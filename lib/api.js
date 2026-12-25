const URL = "https://graphql.anilist.co";

const QUERY = `
  query ($perPage: Int, $sort: [MediaSort], $search: String, $minPop: Int, $status: MediaStatus) {
    Page(page: 1, perPage: $perPage) {
      media(
        type: ANIME
        sort: $sort
        status: $status
        search: $search
        popularity_greater: $minPop
        isAdult: false
      ) {
        id
        title { romaji english }
        coverImage { large }
        averageScore
        seasonYear
        episodes
        genres
      }
    }
  }
`;

function mapAnime(m) {
  return {
    mal_id: m.id,
    title: m.title.english ?? m.title.romaji ?? null,
    images: { jpg: { image_url: m.coverImage?.extraLarge ?? m.coverImage?.large ?? null } },
    score: m.averageScore ? m.averageScore / 10 : null,
    year: m.seasonYear ?? null,
    episodes: m.episodes ?? null,
    genre: m.genres?.[0] ?? null,
  };
}

async function getList(variables) {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables }),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`AniList error: ${res.status}`);

  const json = await res.json();
  return json.data.Page.media.map(mapAnime);
}

export function fetchTrendingAnime(perPage = 20) {
  return getList({ perPage, sort: ["TRENDING_DESC"], status: "RELEASING" });
}

export function fetchPopularAnime(perPage = 50) {
  return getList({ perPage, sort: ["POPULARITY_DESC"] });
}

export function fetchTopRatedAnime(perPage = 30) {
  return getList({ perPage, sort: ["SCORE_DESC", "POPULARITY_DESC"], minPop: 10000, status: "RELEASING" });
}

export function searchAnime(q) {
  return getList({ perPage: 20, sort: ["SEARCH_MATCH"], search: q });
}


// For animeDetails page

const DETAIL_QUERY = `
  query ($id: Int) {
    Media(id: $id, type: ANIME) {
      id
      title { romaji english }
      coverImage { extraLarge }
      description
      averageScore
      seasonYear
      episodes
      genres
      status
      nextAiringEpisode { episode airingAt }
      duration nextAiringEpisode { episode }
      recommendations(perPage: 6, sort: RATING_DESC) {
  nodes {
    mediaRecommendation {
      id
      title { romaji english }
      coverImage { large }
    }
  }
}
    }
  }
`;

export async function fetchAnimeById(id) {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: DETAIL_QUERY, variables: { id: Number(id) } }),
  });
  if (!res.ok) throw new Error(`AniList error: ${res.status}`);

  const json = await res.json();
  const m = json.data.Media;

  return {
    ...mapAnime(m),
    synopsis: m.description ?? null,
    status: m.status ?? null,
    nextEpisode: m.nextAiringEpisode?.episode ?? null,
    duration: m.duration ?? null,
    related: (m.recommendations?.nodes ?? [])
      .map((n) => n.mediaRecommendation)
      .filter(Boolean)
      .map(mapAnime),
    nextEpisode: m.nextAiringEpisode?.episode ?? null,
    airingDay: m.nextAiringEpisode
      ? new Date(m.nextAiringEpisode.airingAt * 1000).toLocaleDateString("en-US", {
        weekday: "long",
        timeZone: "Asia/Karachi",
      })
      : null,
  };
}