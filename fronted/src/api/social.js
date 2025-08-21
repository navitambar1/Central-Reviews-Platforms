const BASE = "http://localhost:8000";

export async function listSocialPosts({ platform, status } = {}) {
  const params = new URLSearchParams();
  if (platform) params.append("platform", platform);
  if (status) params.append("status", status);
  const res = await fetch(`${BASE}/social/posts?${params.toString()}`);
  return res.json();
}

export async function createSocialPost(payload) {
  const res = await fetch(`${BASE}/social/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function publishNow(postId) {
  const res = await fetch(`${BASE}/social/posts/${postId}/publish-now`, {
    method: "POST",
  });
  return res.json();
}

export async function setPostStatus(postId, status) {
  const res = await fetch(`${BASE}/social/posts/${postId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
}
