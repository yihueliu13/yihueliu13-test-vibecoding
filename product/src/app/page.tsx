"use client";

import { useEffect, useState } from "react";
import { Button, Profile } from "storybook";
import { messages as t } from "../messages";
import { supabase } from "../lib/supabase";
import styles from "./page.module.scss";

const PAGE_SLUG = "home";
const LIKED_STORAGE_KEY = `liked:${PAGE_SLUG}`;

export default function Home() {
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { count, error } = await supabase
        .from("page_likes")
        .select("*", { count: "exact", head: true })
        .eq("page_slug", PAGE_SLUG);

      if (error) {
        console.error("讀取按讚數失敗", error);
      } else {
        setLikeCount(count ?? 0);
      }

      if (typeof window !== "undefined") {
        setIsLiked(localStorage.getItem(LIKED_STORAGE_KEY) === "1");
      }
    };
    init();
  }, []);

  const handleLike = async () => {
    if (isLiked || isPending) return;

    setIsPending(true);
    setIsLiked(true);
    setLikeCount((prev) => prev + 1);
    if (typeof window !== "undefined") {
      localStorage.setItem(LIKED_STORAGE_KEY, "1");
    }

    const { error } = await supabase
      .from("page_likes")
      .insert({ page_slug: PAGE_SLUG });

    if (error) {
      console.error("按讚失敗", error);
      setIsLiked(false);
      setLikeCount((prev) => prev - 1);
      if (typeof window !== "undefined") {
        localStorage.removeItem(LIKED_STORAGE_KEY);
      }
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
