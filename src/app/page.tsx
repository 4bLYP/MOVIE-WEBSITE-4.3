import Link from "next/link";
import { searchMovies, getMovieCount } from "@/lib/movies";
import { SearchInput } from "@/components/SearchInput";
import styles from "./page.module.css";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function HomePage({ searchParams }: Props) {
  const { q } = await searchParams;
  const movies = searchMovies(q ?? "");
  const total = getMovieCount();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logoLine}>
          <span className={styles.logoBar} />
          <span className={styles.logoDot} />
          <span className={styles.logoBar} />
        </div>
        <h1 className={styles.title}>CINEMA ARCHIVE</h1>
        <p className={styles.subtitle}>经典电影档案馆 · Retro-Futuristic Database</p>
        <div className={styles.divider} />
        <div className={styles.metaBar}>
          <span>
            收录 <span className={styles.metaCount}>{total}</span> 部经典
          </span>
          {q && (
            <span>
              搜索结果 <span className={styles.metaCount}>{movies.length}</span> 部
            </span>
          )}
        </div>
      </header>

      <SearchInput />

      {movies.length === 0 ? (
        <div className={styles.noResults}>
          <div className={styles.noResultsIcon}>&#x25A1;</div>
          <p>没有找到匹配 &quot;{q}&quot; 的电影</p>
          <p style={{ marginTop: 8, fontSize: 13, opacity: 0.6 }}>
            试试其他关键词 · TRY ANOTHER KEYWORD
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {movies.map((movie, idx) => (
            <Link
              key={idx}
              href={`/movie/${idx}`}
              className={styles.card}
            >
              <div className={styles.cardCorner} />
              <div className={styles.cardTop}>
                <h2 className={styles.cardTitle}>{movie.title}</h2>
                <div className={styles.cardRating}>
                  {movie.rating}
                  <span className={styles.ratingMax}>/10</span>
                </div>
              </div>
              <div className={styles.cardMeta}>
                <span className={styles.cardYear}>{movie.year}</span>
                <span className={styles.cardDirector}>
                  {movie.director.name}
                </span>
              </div>
              <div className={styles.cardTags}>
                {movie.genre.slice(0, 3).map((g) => (
                  <span key={g} className={styles.tag}>
                    {g}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
