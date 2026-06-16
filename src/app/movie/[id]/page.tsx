import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieByIndex } from "@/lib/movies";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;
  const index = parseInt(id, 10);
  const movie = getMovieByIndex(index);

  if (!movie || isNaN(index)) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>
        &#x2190; 返回档案库
      </Link>

      <div className={styles.hero}>
        <div className={styles.decorativeBar} />

        <div className={styles.heroTop}>
          <h1 className={styles.heroTitle}>{movie.title}</h1>
          <div className={styles.heroRating}>
            <span className={styles.ratingBig}>{movie.rating}</span>
            <span className={styles.ratingLabel}>/ 10</span>
          </div>
        </div>

        <div className={styles.heroDivider} />

        <div className={styles.heroMetas}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>年份 YEAR</span>
            <span className={styles.metaValue}>{movie.year}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>片长 DURATION</span>
            <span className={styles.metaValue}>{movie.duration} min</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>导演 DIRECTOR</span>
            <span className={styles.metaValueSm}>{movie.director.name}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>地区 REGION</span>
            <span className={styles.metaValueSm}>{movie.region.join(" · ")}</span>
          </div>
        </div>

        <div className={styles.genreTags}>
          {movie.genre.map((g) => (
            <span key={g} className={styles.genreTag}>
              {g}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionLabel}>剧情简介 / SYNOPSIS</h2>
        <p className={styles.summaryText}>{movie.summary}</p>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  // Not using static generation - rely on dynamic rendering
  return [];
}
