"use client";

import { useEffect, useState } from "react";
import { Button, Profile } from "storybook";
import { messages as t } from "../messages";
import { supabase } from "../lib/supabase";
import styles from "./page.module.scss";

const PAGE_SLUG = "home";
const LIKED_STORAGE_KEY = `liked:${PAGE_SLUG}`;

const readPersistedLiked = () =>
  typeof window !== "undefined" &&
  localStorage.getItem(LIKED_STORAGE_KEY) === "1";

const writePersistedLiked = (liked: boolean) => {
  if (typeof window === "undefined") return;
  if (liked) {
    localStorage.setItem(LIKED_STORAGE_KEY, "1");
  } else {
    localStorage.removeItem(LIKED_STORAGE_KEY);
  }
};

export default function Home() {
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const persistLiked = (liked: boolean) => {
    setIsLiked(liked);
    writePersistedLiked(liked);
  };

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const { count, error } = await supabase
        .from("page_likes")
        .select("*", { count: "exact", head: true })
        .eq("page_slug", PAGE_SLUG);

      if (cancelled) return;

      if (error) {
        console.error("讀取按讚數失敗", error);
      } else {
        setLikeCount(count ?? 0);
      }
      setIsLiked(readPersistedLiked());
    };
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLike = async () => {
    if (isLiked || isPending) return;

    setIsPending(true);
    persistLiked(true);
    setLikeCount((prev) => prev + 1);

    const { error } = await supabase
      .from("page_likes")
      .insert({ page_slug: PAGE_SLUG });

    if (error) {
      console.error("按讚失敗", error);
      persistLiked(false);
      setLikeCount((prev) => prev - 1);
    }
    setIsPending(false);
  };

  return (
    <div className={styles.shell}>
      <main className={styles.container}>
        <section className="ds-page-section ds-avatar-float">
          <Profile
            src="/kay-avatar.png"
            name={t.profile.name}
            info={t.profile.info}
          />
        </section>

        <section className={`ds-page-section ${styles.buttons}`}>
          <Button
            variant="default"
            iconName="instagram-negative"
            label={t.social.instagram}
            onClick={() => window.open("https://instagram.com", "_blank")}
          />
          <Button
            variant="default"
            iconName="medium-negative"
            label={t.social.medium}
            onClick={() => window.open("https://medium.com", "_blank")}
          />
          <Button
            variant="default"
            iconName="linkedin-negative"
            label={t.social.linkedin}
            onClick={() => window.open("https://linkedin.com", "_blank")}
          />
        </section>

        <section className="ds-page-section">
          <Button
            variant="like"
            active={isLiked}
            label={likeCount > 0 ? t.like.withCount(likeCount) : t.like.idle}
            onClick={handleLike}
          />
        </section>
      </main>
    </div>
  );
}
