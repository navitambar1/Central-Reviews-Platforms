import { useEffect, useState } from "react";
import { listSocialPosts, createSocialPost, publishNow } from "../api/social";

export default function SocialPosts() {
  const [posts, setPosts] = useState([]);
  const [platform, setPlatform] = useState("instagram");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  const fetchPosts = async () => {
    const data = await listSocialPosts();
    setPosts(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreate = async () => {
    if (!content.trim()) return alert("Please enter post content");
    await createSocialPost({
      platform,
      content,
      image_url: imageUrl || null,
      scheduled_at: scheduledAt ? new Date(scheduledAt).toISOString() : null,
      status: "scheduled",
    });
    setContent("");
    setImageUrl("");
    setScheduledAt("");
    fetchPosts();
  };

  const handlePublishNow = async (id) => {
    await publishNow(id);
    fetchPosts();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Social Posts</h1>

      {/* Create form */}
      <div className="bg-white text-brandDark rounded-xl border border-brandGold p-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select
            className="p-2 rounded border border-brandGold bg-white text-black"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="instagram">Instagram</option>
            <option value="linkedin">LinkedIn</option>
            <option value="tiktok">TikTok</option>
          </select>

          <input
            className="p-2 rounded border border-brandGold bg-white text-black"
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            placeholder="Schedule time"
          />

          <input
            className="p-2 rounded border border-brandGold bg-white text-black"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Image URL (optional)"
          />

          <button onClick={handleCreate} className="bg-brandGold text-brandDark font-semibold px-4 py-2 rounded hover:bg-yellow-500">
            Schedule Post
          </button>
        </div>

        <textarea
          className="mt-3 w-full p-3 rounded border border-brandGold bg-white text-black"
          rows={4}
          placeholder="Write your caption/content…"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      {/* Posts list */}
      <div className="space-y-4">
        {posts.map((p) => (
          <div key={p.id} className="bg-white text-brandDark rounded-xl border border-brandGold p-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="space-y-1">
                <div className="text-sm uppercase tracking-wider text-gray-500">
                  {p.platform} • <span className="font-semibold">{p.status}</span>
                </div>
                <div className="font-medium whitespace-pre-wrap">{p.content}</div>
                {p.image_url ? <a className="text-blue-600 underline" href={p.image_url} target="_blank" rel="noreferrer">Image</a> : null}
                {p.scheduled_at ? (
                  <div className="text-xs text-gray-500">
                    Scheduled: {new Date(p.scheduled_at).toLocaleString()}
                  </div>
                ) : null}
              </div>

              <div className="flex items-center gap-3">
                {p.status !== "published" && (
                  <button
                    onClick={() => handlePublishNow(p.id)}
                    className="bg-brandGold text-brandDark font-semibold px-3 py-2 rounded hover:bg-yellow-500"
                  >
                    Publish Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <div className="text-gray-300">No posts yet. Create one above.</div>
        )}
      </div>
    </div>
  );
}