window.LEAGUE_CONFIG = {
  course: "ساختمان داده",
  year: "۱۴۰۵",
  topSize: 16,
  repo: "alizn7/DS-ScoreBoard",

  leaguePoints: [
    {ranks: [1, 2], medal: "🥇", percent: 100, points: 3},
    {ranks: [3, 4], medal: "🥈", percent: 90, points: 2.7},
    {ranks: [5, 6, 7], medal: "🥉", percent: 75, points: 2.25},
    {ranks: [8, 9, 10], medal: "", percent: 60, points: 1.8},
    {ranks: [11, 12, 13], medal: "", percent: 50, points: 1.5},
    {ranks: [14, 15, 16], medal: "", percent: 45, points: 1.35}
  ],

  // Only for students outside the top `topSize`; cumulative.
  // at: total-score threshold. null in `at` or `points` = not announced yet.
  checkpoints: [
    {title: "چک‌پوینت اول", at: 500, points: 0.25, date: null, note: ""},
    {title: "چک‌پوینت دوم", at: 900, points: 0.5, date: null, note: ""},
    {title: "چک‌پوینت سوم", at: 1100, points: 0.25, date: null, note: ""}
  ]
};
