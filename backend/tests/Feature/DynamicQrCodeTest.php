<?php

namespace Tests\Feature;

use App\Models\AttendanceQrCode;
use App\Models\Role;
use App\Models\User;
use App\Models\WorkLocation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class DynamicQrCodeTest extends TestCase
{
    use RefreshDatabase;

    private WorkLocation $location;

    protected function setUp(): void
    {
        parent::setUp();

        Carbon::setTestNow(Carbon::parse('2026-12-04 08:00:00.250000', 'UTC'));

        $this->location = $this->makeLocation('HO');
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();

        parent::tearDown();
    }

    private function makeLocation(string $code): WorkLocation
    {
        return WorkLocation::create([
            'code' => $code,
            'name' => "Kantor {$code}",
            'latitude' => -6.2,
            'longitude' => 106.8,
            'radius_meters' => 100,
            'is_active' => true,
        ]);
    }

    private function userWithRole(string $slug): User
    {
        $role = Role::firstOrCreate(
            ['slug' => $slug],
            ['name' => ucfirst($slug), 'is_active' => true]
        );

        $user = User::factory()->create();
        $user->roles()->attach($role);

        return $user;
    }

    private function actingAsRole(string $slug): User
    {
        $user = $this->userWithRole($slug);
        Sanctum::actingAs($user);

        return $user;
    }

    private function generate(?int $locationId = null)
    {
        return $this->postJson('/api/attendance-qr/generate', [
            'work_location_id' => $locationId ?? $this->location->id,
        ]);
    }

    public function test_generate_sets_expires_at_60_seconds_after_valid_from(): void
    {
        $admin = $this->actingAsRole('admin');

        $response = $this->generate()->assertCreated();

        $token = $response->json('data.qr_token');
        $this->assertSame(64, strlen($token));

        $response->assertJsonPath('data.work_location_id', $this->location->id)
            ->assertJsonPath('data.valid_from', '2026-12-04T08:00:00.000000Z')
            ->assertJsonPath('data.expires_at', '2026-12-04T08:01:00.000000Z')
            ->assertJsonPath('data.expires_in', 60);

        // Row database: expires_at terisi, token disimpan sebagai hash.
        $qr = AttendanceQrCode::findOrFail($response->json('data.id'));
        $this->assertNotNull($qr->expires_at);
        $this->assertSame(60, (int) $qr->valid_from->diffInSeconds($qr->expires_at));
        $this->assertSame(hash('sha256', $token), $qr->token);
        $this->assertNotSame($token, $qr->token);
        $this->assertTrue($qr->is_active);
        $this->assertSame($admin->id, $qr->created_by);
    }

    public function test_hr_and_super_admin_can_generate(): void
    {
        $this->actingAsRole('hr');
        $this->generate()->assertCreated();

        $this->actingAsRole('super-admin');
        $this->generate()->assertCreated();
    }

    public function test_employee_cannot_generate(): void
    {
        $this->actingAsRole('employee');

        $this->generate()->assertForbidden();
        $this->assertDatabaseCount('attendance_qr_codes', 0);
    }

    public function test_guest_cannot_generate(): void
    {
        $this->generate()->assertUnauthorized();
    }

    public function test_generate_with_invalid_location_returns_422(): void
    {
        $this->actingAsRole('admin');

        $this->generate(999999)
            ->assertUnprocessable()
            ->assertJsonValidationErrors('work_location_id');
    }

    public function test_second_generate_deactivates_previous_qr_on_same_location_only(): void
    {
        $this->actingAsRole('admin');
        $other = $this->makeLocation('BR');

        $otherQr = $this->generate($other->id)->json('data.id');
        $first = $this->generate()->json('data.id');
        $second = $this->generate()->json('data.id');

        $this->assertFalse(AttendanceQrCode::find($first)->is_active);
        $this->assertTrue(AttendanceQrCode::find($second)->is_active);
        $this->assertTrue(AttendanceQrCode::find($otherQr)->is_active);
        $this->assertSame(
            1,
            AttendanceQrCode::where('work_location_id', $this->location->id)
                ->where('is_active', true)
                ->count()
        );
    }

    public function test_active_returns_metadata_without_token(): void
    {
        $this->actingAsRole('admin');
        $id = $this->generate()->json('data.id');

        Carbon::setTestNow(now()->addSeconds(20));

        $response = $this->getJson("/api/attendance-qr/active/{$this->location->id}")
            ->assertOk()
            ->assertJsonPath('data.id', $id)
            ->assertJsonPath('data.is_active', true)
            ->assertJsonPath('data.expires_at', '2026-12-04T08:01:00.000000Z')
            ->assertJsonPath('data.expires_in', 40);

        $this->assertArrayNotHasKey('qr_token', $response->json('data'));
        $this->assertArrayNotHasKey('token', $response->json('data'));
    }

    public function test_active_returns_404_when_qr_expired_or_missing(): void
    {
        $this->actingAsRole('admin');

        $this->getJson("/api/attendance-qr/active/{$this->location->id}")->assertNotFound();

        $this->generate();
        Carbon::setTestNow(now()->addSeconds(61));

        $this->getJson("/api/attendance-qr/active/{$this->location->id}")->assertNotFound();
    }

    public function test_employee_cannot_see_active_metadata(): void
    {
        $this->actingAsRole('employee');

        $this->getJson("/api/attendance-qr/active/{$this->location->id}")->assertForbidden();
    }

    public function test_valid_token_is_accepted_for_employee(): void
    {
        $this->actingAsRole('admin');
        $token = $this->generate()->json('data.qr_token');

        $this->actingAsRole('employee');
        Carbon::setTestNow(now()->addSeconds(30));

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => $token])
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.work_location_id', $this->location->id)
            ->assertJsonPath('data.work_location', 'Kantor HO');
    }

    public function test_unknown_token_is_rejected(): void
    {
        $this->actingAsRole('employee');

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => str_repeat('a', 64)])
            ->assertUnprocessable()
            ->assertJsonPath('success', false);
    }

    public function test_malformed_token_is_rejected(): void
    {
        $this->actingAsRole('employee');

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => 'pendek'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('qr_token');
    }

    public function test_token_is_rejected_after_60_seconds_with_410(): void
    {
        $this->actingAsRole('admin');
        $response = $this->generate();
        $token = $response->json('data.qr_token');

        // Tepat di detik ke-60 sudah expired (expires_at eksklusif).
        Carbon::setTestNow(Carbon::parse('2026-12-04 08:01:00', 'UTC'));

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => $token])
            ->assertStatus(410)
            ->assertJsonPath('success', false);

        $this->assertFalse(AttendanceQrCode::find($response->json('data.id'))->is_active);
    }

    public function test_token_is_accepted_just_before_expiry(): void
    {
        $this->actingAsRole('admin');
        $token = $this->generate()->json('data.qr_token');

        Carbon::setTestNow(Carbon::parse('2026-12-04 08:00:59.999', 'UTC'));

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => $token])->assertOk();
    }

    public function test_old_token_is_rejected_after_rotation(): void
    {
        $this->actingAsRole('admin');
        $oldToken = $this->generate()->json('data.qr_token');

        Carbon::setTestNow(now()->addSeconds(10));
        $newToken = $this->generate()->json('data.qr_token');

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => $oldToken])
            ->assertUnprocessable()
            ->assertJsonPath('success', false);

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => $newToken])->assertOk();
    }

    public function test_token_is_rejected_before_valid_from(): void
    {
        $this->actingAsRole('employee');
        $rawToken = bin2hex(random_bytes(32));

        AttendanceQrCode::create([
            'work_location_id' => $this->location->id,
            'token' => AttendanceQrCode::hashToken($rawToken),
            'valid_from' => now()->addSeconds(30),
            'expires_at' => now()->addSeconds(90),
            'is_active' => true,
        ]);

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => $rawToken])
            ->assertUnprocessable()
            ->assertJsonPath('success', false);
    }

    public function test_inactive_token_is_rejected(): void
    {
        $this->actingAsRole('employee');
        $rawToken = bin2hex(random_bytes(32));

        AttendanceQrCode::create([
            'work_location_id' => $this->location->id,
            'token' => AttendanceQrCode::hashToken($rawToken),
            'valid_from' => now(),
            'expires_at' => now()->addSeconds(60),
            'is_active' => false,
        ]);

        $this->postJson('/api/attendance-qr/validate', ['qr_token' => $rawToken])
            ->assertUnprocessable();
    }

    public function test_guest_cannot_validate(): void
    {
        $this->postJson('/api/attendance-qr/validate', ['qr_token' => str_repeat('a', 64)])
            ->assertUnauthorized();
    }
}
