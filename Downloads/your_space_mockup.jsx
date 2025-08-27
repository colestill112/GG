// app/your-space/page.tsx (or src/app/your-space/YourSpacePage.tsx)
"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Card, CardContent,
} from "@/components/ui/card";
import {
  Button,
} from "@/components/ui/button";
import {
  Progress,
} from "@/components/ui/progress";
import {
  Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from "@/components/ui/tooltip";
import { Textarea } from "@/components/ui/textarea";

import {
  Heart, Home, Leaf, Send, Users, Sticker, Share2, Flag, Filter,
} from "lucide-react";

// ———————————————————————————————————————————
// Types
type ReactionKey = "seed" | "heart" | "fire";
type Post = {
  id: number;
  name: string;
  time: string;
  text: string;
  reactions: Record<ReactionKey, number>;
  flagged?: boolean;
  flagReason?: string;
  staffPick?: boolean;
  isFriend?: boolean; // simulated flag
};

// ———————————————————————————————————————————
// Page
export default function YourSpacePage() {
  // — Garden state & data
  const [activePlant, setActivePlant] = useState<any | null>(null);

  const plants = [
    {
      id: 1,
      name: "Seedling",
      stage: "Seedling",
      color: "text-lime-500",
      ring: "ring-lime-300",
      size: "w-8 h-8",
      progress: 25,
      streak: 2,
      badges: ["First Quest", "Gratitude"],
      history: [
        "Planted from completing 1 quest",
        "Breath break ×3",
        "Gratitude share",
      ],
      tip: "Do a 60-second box-breath today to water this seed.",
    },
    {
      id: 2,
      name: "Sprout",
      stage: "Sprout",
      color: "text-green-500",
      ring: "ring-emerald-300",
      size: "w-10 h-10",
      progress: 55,
      streak: 5,
      badges: ["Consistency 3d", "Helper"],
      history: ["Named your sprout", "Joined Lo-Fi Loft", "Shared a reflection"],
      tip: "Take a 5-minute walk without your phone.",
    },
    {
      id: 3,
      name: "Bloom",
      stage: "Bloom",
      color: "text-pink-500",
      ring: "ring-pink-300",
      size: "w-12 h-12",
      progress: 85,
      streak: 9,
      badges: ["Boundary Boss", "Week 3"],
      history: [
        "Completed Resilience 101 – Week 3",
        "Helped a peer",
        "Kept a boundary",
      ],
      tip: "Celebrate a micro-win in the community chat.",
    },
  ];

  // — Weekly reflection + board
  const [reflection, setReflection] = useState("");
  const [filter, setFilter] = useState<"all" | "mine" | "friends" | "staff">("all");
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      name: "Sam",
      time: "3h",
      text:
        "A stranger paid for my coffee and reminded me kindness is everywhere.",
      reactions: { seed: 2, heart: 5, fire: 1 },
      isFriend: true,
    },
    {
      id: 2,
      name: "Rae",
      time: "Yesterday",
      text:
        "Set a tiny boundary with love. It felt huge and I’m proud.",
      reactions: { seed: 1, heart: 3, fire: 2 },
      staffPick: true,
      isFriend: false,
    },
  ]);

  const isAdmin = false; // simulate: flagged posts hidden for non-admins

  function addReflection() {
    if (!reflection.trim()) return;
    setPosts((prev) => [
      {
        id: Date.now(),
        name: "You",
        time: "Just now",
        text: reflection.trim(),
        reactions: { seed: 0, heart: 0, fire: 0 },
        isFriend: true,
      },
      ...prev,
    ]);
    setReflection("");
  }

  function addReaction(postId: number, type: ReactionKey) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, reactions: { ...p.reactions, [type]: p.reactions[type] + 1 } }
          : p
      )
    );
  }

  function flagPost(postId: number, reason: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, flagged: true, flagReason: reason } : p
      )
    );
  }

  const filteredPosts = useMemo(() => {
    let list = posts;
    if (!isAdmin) list = list.filter((p) => !p.flagged); // hide flagged for non-admins

    if (filter === "mine") return list.filter((p) => p.name === "You");
    if (filter === "friends") return list.filter((p) => p.isFriend);
    if (filter === "staff") return list.filter((p) => p.staffPick);
    return list;
  }, [filter, posts, isAdmin]);

  // — Share to Stories
  const [sharePost, setSharePost] = useState<Post | null>(null);
  const [storyLayout, setStoryLayout] = useState<"square" | "portrait" | "landscape">("portrait");
  const [stickers, setStickers] = useState({
    logo: true,
    heart: false,
    seed: true,
    confetti: false,
  });

  function toggleSticker(key: keyof typeof stickers) {
    setStickers((s) => ({ ...s, [key]: !s[key] }));
  }

  const storyRef = useRef<HTMLDivElement>(null);
  function exportStory() {
    // Stub: wire up html2canvas or dom-to-image here if desired
    // html2canvas(storyRef.current!).then(canvas => ...)
    console.log("Export story clicked", { layout: storyLayout, stickers, sharePost });
    alert("Export is a stub in this mock. Hook up html2canvas/dom-to-image here.");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-pink-50 flex flex-col">
      {/* — Header */}
      <header className="px-6 pt-8 pb-4 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-teal-400 to-lime-500">
          Your Space ✨
        </h1>
        <p className="text-gray-700 mt-2 text-sm font-medium">
          Your launchpad for growth, community & joy
        </p>
      </header>

      {/* — Quick Stats */}
      <div className="grid grid-cols-3 gap-3 px-4 mb-8">
        <Card className="rounded-2xl shadow-md text-center border border-lime-200">
          <CardContent className="py-3">
            <p className="text-xs text-gray-500">Seeds Planted</p>
            <p className="font-extrabold text-lime-600 text-xl">12</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-md text-center border border-pink-200">
          <CardContent className="py-3">
            <p className="text-xs text-gray-500">Plants Growing</p>
            <p className="font-extrabold text-pink-500 text-xl">7</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-md text-center border border-teal-200">
          <CardContent className="py-3">
            <p className="text-xs text-gray-500">Good Seeds</p>
            <p className="font-extrabold text-teal-500 text-xl">20</p>
          </CardContent>
        </Card>
      </div>

      {/* — Recovery Quests (sample) */}
      <section className="px-4 mb-8">
        <h2 className="font-bold text-lg mb-3 text-purple-600">Recovery Quests 🌱</h2>
        <Card className="rounded-2xl shadow-lg mb-3 border border-pink-100">
          <CardContent className="flex items-center justify-between py-4 px-3">
            <div>
              <p className="text-base font-semibold text-gray-800">Morning Gratitude</p>
              <p className="text-xs text-gray-500">2 min • Self Care</p>
            </div>
            <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full px-5">
              Start
            </Button>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-lg mb-3 border border-purple-100">
          <CardContent className="flex items-center justify-between py-4 px-3">
            <div>
              <p className="text-base font-semibold text-gray-800">Weekly Reflection</p>
              <p className="text-xs text-gray-500">Prompt ready</p>
            </div>
            <Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-white rounded-full px-5">
              Share
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* — Your Garden (interactive) */}
      <section className="px-4 mb-8">
        <h2 className="font-bold text-lg mb-3 text-green-600">Your Garden 🌸</h2>
        <Card className="rounded-2xl shadow-lg border border-lime-200">
          <CardContent className="py-6">
            <TooltipProvider>
              <div className="grid grid-cols-3 gap-4">
                {plants.map((plant) => (
                  <Dialog key={plant.id} onOpenChange={(open) => !open && setActivePlant(null)}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <DialogTrigger asChild>
                          <button
                            onClick={() => setActivePlant(plant)}
                            className={`relative flex flex-col items-center justify-center rounded-2xl border bg-white/70 backdrop-blur p-3 hover:shadow-md transition shadow-sm ring-2 ${plant.ring}`}
                          >
                            {/* streak glow */}
                            {plant.streak >= 3 && (
                              <span
                                className="absolute -inset-1 rounded-2xl bg-pink-300/20 blur-md animate-pulse"
                                aria-hidden
                              />
                            )}
                            {/* progress ring */}
                            <div className="relative">
                              <svg className="-rotate-90 w-16 h-16" viewBox="0 0 36 36" aria-hidden>
                                <path
                                  d="M18 2 a 16 16 0 1 1 0 32 a 16 16 0 1 1 0 -32"
                                  fill="none"
                                  stroke="#eee"
                                  strokeWidth="4"
                                />
                                <path
                                  d="M18 2 a 16 16 0 1 1 0 32 a 16 16 0 1 1 0 -32"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                  strokeDasharray={`${plant.progress}, 100`}
                                  className={`${plant.color}`}
                                />
                              </svg>
                              <Leaf className={`absolute inset-0 m-auto ${plant.size} ${plant.color} rotate-90`} />
                            </div>
                            <p className="text-xs text-gray-700 mt-2 font-semibold">{plant.name}</p>
                            <p className="text-[10px] text-gray-500">
                              {plant.progress}% grown • 🔥{plant.streak}d
                            </p>
                          </button>
                        </DialogTrigger>
                      </TooltipTrigger>
                      <TooltipContent className="text-xs">Tap to view growth, badges & tips</TooltipContent>
                    </Tooltip>

                    {/* Plant detail modal */}
                    <DialogContent className="rounded-2xl">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <Leaf className={`${plant.color}`} /> {plant.name}
                        </DialogTitle>
                        <DialogDescription>
                          Progress, streak, badges, and a tiny action to “water” your plant.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-600">Growth</p>
                            <p className="text-xs font-semibold">🔥 Streak: {plant.streak} days</p>
                          </div>
                          <Progress value={plant.progress} />
                        </div>
                        {/* Badges */}
                        <div>
                          <p className="text-xs text-gray-600 mb-2">Badges</p>
                          <div className="flex flex-wrap gap-2">
                            {plant.badges.map((b: string, i: number) => (
                              <span
                                key={i}
                                className="text-[11px] px-2 py-1 rounded-full bg-gradient-to-r from-teal-100 to-pink-100 border font-medium"
                              >
                                {b}
                              </span>
                            ))}
                          </div>
                        </div>
                        {/* History */}
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Recent milestones</p>
                          <ul className="text-sm list-disc ml-5 space-y-1">
                            {plant.history.map((h: string, i: number) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        </div>
                        {/* Tip / action */}
                        <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-teal-50 to-pink-50 p-3 border">
                          <p className="text-sm font-medium">Tip: {plant.tip}</p>
                          <Button size="sm" className="rounded-full bg-teal-500 hover:bg-teal-600 text-white">
                            Mark done
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </TooltipProvider>

            <p className="text-sm text-gray-700 mt-4 text-center">
              Earn <span className="font-semibold">badges</span>, build a 🔥 <span className="font-semibold">streak</span>,
              and watch your garden glow as you grow.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* — Weekly Reflection */}
      <section className="px-4 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-lg text-purple-600">Weekly Reflection 🗓️</h2>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <Tabs value={filter} onValueChange={(v: any) => setFilter(v)}>
              <TabsList className="rounded-xl bg-gray-100">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="mine">My Posts</TabsTrigger>
                <TabsTrigger value="friends">Friends</TabsTrigger>
                <TabsTrigger value="staff">Staff Picks</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <Card className="rounded-2xl shadow-lg border border-purple-100 mb-4">
          <CardContent className="space-y-4 pt-5">
            <div className="bg-gray-50 rounded-xl p-3 border">
              <p className="text-sm font-semibold mb-1">This Week's Prompt</p>
              <p className="text-sm text-gray-700">
                What’s one small act of kindness you witnessed or experienced that reminded you there’s still so much good in
                the world? 💕
              </p>
            </div>
            <div>
              <Textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="Share your story here… Your words might be exactly what someone needs to hear today 💕"
                className="min-h-[90px] rounded-xl"
              />
              <div className="flex justify-end mt-2">
                <Button onClick={addReflection} className="rounded-full bg-pink-500 hover:bg-pink-600 text-white">
                  Post to Community Board
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Public Board Stream */}
        <div className="space-y-3">
          {filteredPosts.map((p) => (
            <Card key={p.id} className="rounded-2xl shadow-sm border">
              <CardContent className="py-3">
                <div className="flex items-center gap-2 justify-between">
                  <p className="text-sm font-semibold">{p.name}</p>
                  <span className="text-xs text-gray-500">{p.time}</span>
                </div>
                <p className="text-sm text-gray-800 mt-1">{p.text}</p>

                {/* Reactions + actions */}
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <button
                    onClick={() => addReaction(p.id, "seed")}
                    className="flex items-center gap-1 text-lime-600 hover:underline"
                  >
                    🌱 {p.reactions.seed}
                  </button>
                  <button
                    onClick={() => addReaction(p.id, "heart")}
                    className="flex items-center gap-1 text-pink-500 hover:underline"
                  >
                    💖 {p.reactions.heart}
                  </button>
                  <button
                    onClick={() => addReaction(p.id, "fire")}
                    className="flex items-center gap-1 text-orange-500 hover:underline"
                  >
                    🔥 {p.reactions.fire}
                  </button>

                  {/* Share */}
                  <button
                    onClick={() => setSharePost(p)}
                    className="ml-auto flex items-center gap-1 text-purple-600 hover:underline"
                  >
                    <Share2 className="w-3 h-3" /> Share
                  </button>

                  {/* Flag w/ reason */}
                  <FlagMenu
                    onFlag={(reason) => flagPost(p.id, reason)}
                    disabled={!!p.flagged}
                  />
                </div>

                {/* Staff pick / Flag note (admin view simulation) */}
                {isAdmin && p.flagged && (
                  <p className="mt-2 text-xs text-red-600">Flagged: {p.flagReason || "unspecified"}</p>
                )}
                {p.staffPick && (
                  <p className="mt-2 text-xs text-purple-600">⭐ Staff Pick</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* — Share to Stories Modal */}
      {sharePost && (
        <Dialog open={!!sharePost} onOpenChange={(o) => !o && setSharePost(null)}>
          <DialogContent className="rounded-2xl">
            <DialogHeader>
              <DialogTitle>Share to Stories</DialogTitle>
              <DialogDescription>Turn your reflection into a branded story.</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-gray-600 mr-1">Layout:</span>
                <Button
                  size="sm"
                  variant={storyLayout === "square" ? "default" : "outline"}
                  onClick={() => setStoryLayout("square")}
                >
                  Square
                </Button>
                <Button
                  size="sm"
                  variant={storyLayout === "portrait" ? "default" : "outline"}
                  onClick={() => setStoryLayout("portrait")}
                >
                  9:16
                </Button>
                <Button
                  size="sm"
                  variant={storyLayout === "landscape" ? "default" : "outline"}
                  onClick={() => setStoryLayout("landscape")}
                >
                  16:9
                </Button>

                <span className="text-xs text-gray-600 ml-3">Stickers:</span>
                <Button
                  size="sm"
                  variant={stickers.logo ? "default" : "outline"}
                  onClick={() => toggleSticker("logo")}
                >
                  <Sticker className="w-3 h-3 mr-1" /> Logo
                </Button>
                <Button
                  size="sm"
                  variant={stickers.heart ? "default" : "outline"}
                  onClick={() => toggleSticker("heart")}
                >
                  💖
                </Button>
                <Button
                  size="sm"
                  variant={stickers.seed ? "default" : "outline"}
                  onClick={() => toggleSticker("seed")}
                >
                  🌱
                </Button>
                <Button
                  size="sm"
                  variant={stickers.confetti ? "default" : "outline"}
                  onClick={() => toggleSticker("confetti")}
                >
                  🎉
                </Button>
              </div>

              {/* Preview */}
              <div
                ref={storyRef}
                className={`relative w-full ${
                  storyLayout === "square"
                    ? "aspect-square"
                    : storyLayout === "portrait"
                    ? "aspect-[9/16]"
                    : "aspect-[16/9]"
                } rounded-2xl overflow-hidden border bg-gradient-to-br from-pink-100 via-yellow-100 to-teal-100`}
              >
                <div className="absolute inset-0 p-6 flex flex-col">
                  <div className="flex items-center justify-between">
                    {stickers.logo && (
                      <span className="text-[10px] px-2 py-1 rounded-full bg-white/80 border font-semibold">
                        Give Good
                      </span>
                    )}
                    {stickers.confetti && <span className="text-xl">🎉</span>}
                  </div>
                  <div className="flex-1 flex items-center justify-center text-center px-2">
                    <blockquote className="text-base md:text-lg font-semibold text-gray-800">
                      “{sharePost.text}”
                    </blockquote>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">— {sharePost.name}</span>
                    <span className="text-[10px] px-2 py-1 rounded-full bg-white/70 border">#GoodSeeds</span>
                  </div>
                </div>
                {stickers.heart && (
                  <span className="absolute bottom-2 left-2 text-2xl">💖</span>
                )}
                {stickers.seed && (
                  <span className="absolute bottom-2 right-2 text-2xl">🌱</span>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSharePost(null)}>
                  Close
                </Button>
                <Button className="bg-pink-500 text-white rounded-full" onClick={exportStory}>
                  Save image
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* — Quick Jump Tabs */}
      <section className="px-4 mb-24">
        <h2 className="font-bold text-lg mb-3 text-pink-600">Quick Jump ⚡</h2>
        <Tabs defaultValue="circle">
          <TabsList className="grid grid-cols-3 gap-2 bg-gradient-to-r from-pink-100 via-yellow-100 to-green-100 rounded-xl p-1">
            <TabsTrigger value="circle">Circle</TabsTrigger>
            <TabsTrigger value="hangout">Hang-Out</TabsTrigger>
            <TabsTrigger value="course">Course</TabsTrigger>
          </TabsList>
          <TabsContent value="circle" className="mt-3">
            <Card className="rounded-2xl shadow-md border border-purple-100">
              <CardContent className="py-4 text-center">
                <p className="font-semibold text-gray-800">Safe Space Sanctuary</p>
                <p className="text-xs text-gray-500">Jump back in</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="hangout" className="mt-3">
            <Card className="rounded-2xl shadow-md border border-teal-100">
              <CardContent className="py-4 text-center">
                <p className="font-semibold text-gray-800">Lo-Fi Loft</p>
                <p className="text-xs text-gray-500">Vibe & connect</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="course" className="mt-3">
            <Card className="rounded-2xl shadow-md border border-lime-100">
              <CardContent className="py-4 text-center">
                <p className="font-semibold text-gray-800">Resilience 101</p>
                <p className="text-xs text-gray-500">Continue learning</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* — Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t-2 border-pink-100 shadow-lg grid grid-cols-5 py-2">
        <div className="flex flex-col items-center text-xs font-medium text-gray-700">
          <Home className="w-6 h-6 mb-1 text-teal-500" />
          Your
        </div>
        <div className="flex flex-col items-center text-xs font-medium text-gray-700">
          <Heart className="w-6 h-6 mb-1 text-pink-500" />
          Feel
        </div>
        <div className="flex flex-col items-center text-xs font-medium text-gray-700">
          <Users className="w-6 h-6 mb-1 text-purple-500" />
          Community
        </div>
        <div className="flex flex-col items-center text-xs font-medium text-gray-700">
          <Leaf className="w-6 h-6 mb-1 text-lime-500" />
          Grow
        </div>
        <div className="flex flex-col items-center text-xs font-medium text-gray-700">
          <Send className="w-6 h-6 mb-1 text-yellow-500" />
          Send
        </div>
      </nav>
    </div>
  );
}

// ———————————————————————————————————————————
// Flag menu (inline, lightweight)
function FlagMenu({ onFlag, disabled }: { onFlag: (reason: string) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("Inappropriate");

  return (
    <div className="relative">
      <button
        className={`flex items-center gap-1 text-xs ${disabled ? "text-gray-300" : "text-gray-400 hover:text-red-500"}`}
        onClick={() => !disabled && setOpen(!open)}
        disabled={disabled}
      >
        <Flag className="w-3 h-3" /> {disabled ? "Flagged" : "Flag"}
      </button>
      {open && !disabled && (
        <div className="absolute right-0 mt-2 w-40 rounded-lg border bg-white shadow-lg p-2 z-10">
          <p className="text-[11px] text-gray-500 mb-1">Reason</p>
          <select
            className="w-full border rounded px-2 py-1 text-xs"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          >
            <option>Inappropriate</option>
            <option>Spam</option>
            <option>Support needed</option>
          </select>
          <Button
            size="sm"
            className="mt-2 w-full bg-red-500 hover:bg-red-600 text-white"
            onClick={() => {
              onFlag(reason);
              setOpen(false);
            }}
          >
            Report
          </Button>
        </div>
      )}
    </div>
  );
}
