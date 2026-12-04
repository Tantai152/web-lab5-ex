const BASE_URL = 'http://localhost:5000';

async function main() {
  // Fetch current reels to obtain the first reel's _id and initial endorsements.
  const res = await fetch(`${BASE_URL}/api/v2/reels`);
  if (!res.ok) {
    throw new Error(`GET /api/v2/reels failed: ${res.status}`);
  }
  const reels = await res.json();
  if (!Array.isArray(reels) || reels.length === 0) {
    throw new Error('No reels found to endorse');
  }

  const reel = reels[0];
  const id = reel._id;
  const initialCount = reel.endorsements ?? 0;

  console.log(`Initial Count: ${initialCount}`);
  console.log(`Concurrent Requests: 25`);

  // Fire 25 parallel PATCH endorse requests.
  const responses = await Promise.all(
    Array.from({ length: 25 }).map(() =>
      fetch(`${BASE_URL}/api/v2/reels/${id}/endorse`, {
        method: 'PATCH',
      })
    )
  );

  const failures = responses.filter((r) => !r.ok);
  if (failures.length > 0) {
    throw new Error(`${failures.length} endorse request(s) failed`);
  }

  // Re-fetch to confirm final endorsements.
  const finalRes = await fetch(`${BASE_URL}/api/v2/reels`);
  const finalReels = await finalRes.json();
  const finalReel = finalReels.find((r) => r._id === id);
  const finalCount = finalReel?.endorsements ?? 0;

  console.log(`Final Count: ${finalCount}`);

  if (finalCount === initialCount + 25) {
    console.log('[PASS] Atomic $inc prevented all race conditions!');
    process.exit(0);
  } else {
    console.log(
      `[FAIL] Expected ${initialCount + 25}, got ${finalCount} (lost updates detected)`,
    );
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
