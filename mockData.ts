import { Post, User } from "./types";

export const CURRENT_USER: User = {
  id: "u1",
  username: "LunaTheBeagle",
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAaP-jIYmZY2z2SJNpQuYQDrEzcH9tCaSrIRiG5jFfHx-V5If3qg9E_W4BZBHFpqiMgE6A6jau7roB_oX0nWo37az4H0r_8dVbXkvZf_29dpb48XuQz1NyPUr_yQrmRfPWrmkXGR7bSCXHOQvWWIaoBXU6xqhDQ8oZ9xBVP5DB3YIMfGkcKsAm0ox-g_sPFCmuFSJCEjui5BG3EXWJLX3bWjBKxZfYtHXv7R9HDJ6YqGu3_KwXt1bkVJ5SAaWRx_WNppyx2xvNgZ4o",
  bio: "Just a beagle living her best life. Lover of naps, snacks, and long walks in the park.",
  stats: {
    posts: 150,
    followers: "2.5k",
    following: 312,
  },
};

export const MOCK_USERS: Record<string, User> = {
  catlover22: {
    id: "u2",
    username: "catlover22",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCwDcAnE_KfVGAo6L5lnkcxtpl35POw8xPVzBfdia8gGEqK6KJboFBTlhIWSkDMT1gWYV_8-fYHucnNTkXsobDNb4oAp0A0uqB32KbZsceOdglK2edKOwshuf9nqqmmXbFnJOTmno8WputAT5uxPK95HJscOe1_JnG6rGHRuEHmwfpwo5W2ZW3pbWoFZuVORe6TCub51yYp1n0VOpnCYwnf-nGSpChYr345XEZDfHfSS0wBqhqdXUvTdbLpzBhkVU1odINqcpcbQ0s",
  },
  doggo_life: {
    id: "u3",
    username: "doggo_life",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqkVYA3eFlLUCYWF1Y-hYC_zrhlyddUo7itMD8-Mr8gCAaa_bDSeBtxgiTrlKShjzdoREnu05yFs_UiTTXYcM3tgqb7SfPUG1gG-ESHGbflU1E_LyKbXfcqvHZPeX-twtRLIt07R2PKRm08mzJPBqIfl7u6n70mBXBAHw7EDi4np1sELENB-cs8Gy-633EAo5t29H4cMftAAHWHOWtTa3CemcLV6EgIUu5md6Ef-E0nR9wF1YYnf4eu99CAJ8B1ji2HLB1bQcapNk",
  },
  golden_days: {
    id: "u4",
    username: "golden_days",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPACf2_K7S3HCteyjopNP4GG2GO0BFE9qtRhVTFFvMH4blpTIn6rfLlikKZEtXk4_HgtqMVLVUSOF1mfdJOoJlxqT_pZgeByunfqjdbXmB1TmxGSuOQJuek1Q8O7Y85PUMbCGcsuFKxUXUTFxfBmZ2xH6A0npgcJLUWVHk91w7go8XEWtIpLK07UvJvITmTMkhACDpsiFmE_HBMyPwptbZO6i_7t_X2W1PofXMYzcyEreAsODFYCvAoJW5817NybBF2cW93L1VqOA",
  },
  bella: {
    id: "u5",
    username: "bella_the_beagle",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAb9_QcNkEnWE0THxYBvY9_CFtN-iZlOUGG5DfE-oDwlA1HriMUaO-H-CxxLqVASKkn7TehNEL9J0QFxDfgyxPCrdwzA4l74ZdXN_yD8wBYR1imMgQnbBYADiXkLPieTQHUQ2RPMskMY6WkOolYXokyVKNpEiLkNh0sP58cjnFr59OS0ruIFrfIND9EM7BH_TKeVQnKxRqZ_srbLA_ITojCxeO8t5uJcy7MLiXQMpAQgcin11e_2N2iBN2YuDUJxqhpm870BkYkhtg",
  },
  max: {
    id: "u6",
    username: "max_the_golden",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAycWh-lQALYG5rwYpVVxhEqTSp-3E0bT8uHBGhUILVDhwTvAH7nJsvaey7K5RgLPjpvt1JFSN29nQAkOqOGzdulRXujkXNi0zSB2vEELwpn7SxwPH4p2weJYFWkrZhtrLD-108jKDN4KiMALQb_Qk_GU7GHcjqTnw_-elD_DwmzPgmRLL0pTycceVQZcGAECEFZjqoXLgluvbKclEIN5QsT0Zcn2rb7JHJsCeIR60L3pMtrd6PQ0Yor9p17orzicon5gkw-Ja8bpM",
  },
};

export const EXPLORE_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAisbAjs_wYj4RJu_3I5aZvTZW6sxQlTQ6UzXR0v4cW_E99C1qOcHhvnGAR8jX1E8Mfoa-Vw_1juTUrrJFnu5j6Eszwwz2ilt9aY67QZaNGn3tLuY4cmEFJyCWYNFzWXvlxoI7Jvt_p-d5ngoJiB4KQfm6hd4k-5jlegOGqh0Tnmws9OU9HlAm6akgnb2TeLCpdLuKXl9lFRUtB4n_2FiLaT1kxydZV6HnlH2bixr9TzVnaMrIYrWfMncLadeO1roqyEBy5D_DSxcQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCSFdhBVsLdmEGL5a3kMYJvpkYOOW7mFgYILuZXEYXwG9FSkai8OHkDLjz_A5Ur4QDj6201cHDbTg-hHpbY6l4fIdFfkhNJrkMQWAaqw6E1RtoXKMr6RfIoMfW6r30_UGyc4DpEZ5s0p9ZSgE0WMZJ3aneEEE4Dhnsit-em_k26p-ey1RZcY2mAZGXenqJJbVDxaGp1FsDGoikiMozsMx--mPjFtRxOVsxXPn5xcxSOUyp2pxh2Kgu427ck1majFiKUkUpMR8WNQTI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuApSkC7ycnmitiDNQulSO0eCvediOWS8t51qe2RevVLW2j9OM_mVrRZABDaPglhqmMixpGwq7-S6kHEeRgqkpV5fTFir06srwqttTgLSxq_7hWrhmlJqXbtVmrv83ioHtbdC_EmUtbnC8C7SV9Q7y24k19ScKc0KTiOIRJplsSKXC9-lnZU4hA14CkWahwPO1y9R3ZBMRA396ei_DI_z0t0KCc6pz8heB1z2QQrjrkZppPy1eQwlsZVCDMTwnTsAaY6QZZ5KY5gh5E",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCIs2zrSBUvMgsjm-kEAEs7qu3MUoOVPI-SI4xn_H2lSEANvO328LKdU_RhLU1CbOPXXqzbJfPgpJzqD56BHdXN45eWiVWm5_KXXa0gAq5wi-DjBT01BnM6qTM8ywvJ_tglcobT48SoyJKT7_SyvcsaqtAeiXUXaOWeeYsOja8JPoyMCOxB7J9FrmaRItnZXphF9XI3mZngKfLy4L55SuwU5dOS9p6awvt_XhPI7VTHSQBlEcZ5k3SKBwZiS85lSxhWS_iUWmrslys",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuATRPNhJEFLO0VtfPyIu1pYx3F3NEdBf_32EUfw34HGzt61CqUP_X_l7wq1Ec1v6B1QigGrG1SIzu541dd4ZEPuBLxAEsoO5vNqJC0LwqaZVpR6MWmvXPS2Lf-XpScRfLuCrNr41LXBb_f1COVpzp8isRSbRHxZrAenG1VwRMcbOo16ADZmuFW4oi04q_6PNvaAUzCKBYuA-zOGVNmjdrnABW_7rqtUV0Jac3NC5dEmi4Xcz1bX35hLocL9-_QDx0RAGT467ONeoNQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD50uapPscaCv0dC7_GztsBNMDD_QxPz_cUsQY9iQCEAedDMOIys2Kf_wk1Lg0Iwyr9L2Zn_NSR66x0YNe9SES4h4A4JqTlXdFZdvtm7pIN3ydA6XYyT7bRJaOvdyC657pitb4zfkdSdhpP7pq_iWCmXrnlgpfSwyKUElCOf6IXOsg-X-RXE1QWp-Fvok19OE4U21uEzQBE7pRICeZwnbhCaksL8U08r_vsy8fAE2Ah0pqhFuCUup1lAiVWxiQfSSnPLQpV-12ocbQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB6vwtfPNqmRlVjXV2xrIyGMSKTdOfQQe8q_SSDS6mMruyCuZApouE4cvcMMPDTzXqzK38yIB1TeT-ju2A9MlHEn6d9MGGYr1b0LwQNxv4NtMfWniocTqavB_RLvgrHf6lnwQAkxg-lzBKFtoqp-7fSe9bjBtsfkvC8oMi5uhRSczGwdvofgY4nw-1QS4k3IXkgnwsvl1yy40VmVMztwiDxMFB-yHcB-kEL_CJg7GdF0buTXijNJXl6tFZ_nxAW-OVsy7_NGLWTjuo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuASsmrjIqqtLcdwQv2VLjgyJU1q3wlmsl4TL_E7l7bYcBTJizHcFNyQV7mSEvuk0AJZsOptrmQ5ftjDr-3zf7c01AX3CXi3BUS3b_-wizMyTBFR6cch7Bi7lHTykNa5tPeBSQCzUzb0I7NrY7MM4WSySnhLJuQhvQw5xY2dy97TjOffg0yaY-f-FuSK6KrCa-J8zn2wrf7YnfBQwTn5vMnzD7TVKjg4Zrqbu7aRUgpdllTR7sUl_ix42GmqvUGgERrtHIfRrY3x4l8",
];

export const PROFILE_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAFYPvzz8sQi6DXI9QV0pwZhAG7XfntMUuNvDR4fM5a8jzsKFi0MmzEevql-mnqDKbE-gFkj_-QYaLGG-a8sT2QIA4s6VOCH6Oypk48nyhgNtgfaAOcIce10Peq8NRpbfx0QiwWEuOR8qEyxEdwnLQKvsnkHQBYtV25Kq_SuJqIs1OBfqs-WEtK09p_d1CnAS2eh5oSHbkXDI9WTPOnnXUcl27mkQ3HL6DvOFrK3IJdGPQkbo166ohIPQvCLybzOPmp04hkW5dLR2s",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB_l4lcFE5_stfLuX_uWCxQxDc4EDrx6TOupmoq1SHOyWp6pKsZOn_9ZpTY2_G2rIU-kLXEp7LcwEipB6snZiYpzAjdslrcVTEk5xgG6d8LixHGZyaOBjpb_0jXogqYXUW3yDRArEhfyAPbRsZpqq5N3dx4YV56F-EM_LjhgA36Ir9DwNc7ehF2W370mw68cj23ZP0ITu7S4utaCdEJInlZd_0c41bcHor7oOQlApt37m5LxrLYpED-daYpX8eOwftyA5_hfNrnaFk",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC82D5KgIg7HaFiCdQW9UbK1Vppyw25l5F2ynW7vxMlKrclyJUVsB255-AX1vB0h8NqinYCLYMPt84W0OO71zKFLUXOOi78KcFbc2B5HtPW7vEYzclXYjlHm51_T_pZenzwrfdpbuCqckUU5fOgxNYN-srQNpkiEY00kP_c80NLqBY2Fz3Eyy7yfwWgG-Kbi6-S6P8fp_9Hq5-59i9hL8tExJK1L7_Sh3doc1pAvBcfMWnirJBA0xwVkueU0eAeB8oo5xqruKJ9Bdc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCvLQG944POw9rR9iSNJJgGqmZ0Brxou0om5BR6xeK704brl6wsMh_TUyD9-S-beZ3gssViIyNFPmEO4GwJN_mKN01HpX9L6rv-E28_2F_6_WnZsEydGT6eKrDW1_4w1Qsx-Yj10gClLwiMZ-qjcFhwagYljj_2Np97nCmTa3A4gm2LpymjDFT27NSK-jixtHCqTNjjA_2bYIfBTgXhNm9_U4rfj5j5Tvb6nwjyeBxmTIA31DMJl9_ayseAFCwW58KLleKKLlO1rUk",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD02rNm8IjhVSvlEZTaBl2_3xTVw-5CtQEsPSl91AIYF1QE4pG9kdLrwtxdGp-TtL-RAIO3eYSE7sZdFWBr4J33zsLlQzowqM40n_L5bmINcP4Uo_g5Kj8tQzGo6QyoKndnBxa8uJpfqDpo1RnnFGkTT86JTTK5bOvD2JhTkUvJPq4V7WPg8ncf7fQbllTHmVUeBNLTissVvVUe90IV6hNjyFtFJQJUDA6oIJsRh5rDWH2cKt5ITn-oylpGRUwgLUhvhIjC6rWwsa4",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAYWII39PdbePCWJtuwCMq8rE3MsnKwf2EE4eTupgy6dGcvBTlpxuOkSCdc91bDFFwYSJ3275uv4fH71-tucai4vF3UkgTNlFJ1wjMZEc9HtXsK9Or4U21I5wNRO39dQ8qHWKxpXLCxbVoXNhj_buySlEESOxQ5w1i8IDurRtuEFZxvv-USnNg4M0_yTcrYjaoe4qotIaNO1QasT5wwhyNlIt4jYykAOKG42IVv3ofSSbwJ6K_lx6p8qJgY_gJpBrgdz6wfMTidSe0",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCXn5rPL2qhiuyWB6yKQlZwYfUwPSc7JYiSuVWqZ6jSd7Ge42DvbDhhmV79-X_t_LrSLKU2OdPI99NR8WEQvhznf2txJFERNjYzD00LxfQgXvP5Gb2zlqhe50rntrtx-CQ1TI8jfbAzgPFQIb2K1dA4mP8IOo1NRieFyTiYdc-bir12c721q1OoSFO1V0soYjF2LoJNRNqwrcj0UBY2lpQFw7J8pmNmZEgu4JsCWwv0lk-MZiiLYORwZZfnH9V16eQGKIJgJwMlOgc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCiZR3tuOqvBoJ3zdCHTOr13Uw4N83KS9051YinvhvS7ZtmRzIdjzOF6FSPfzwmvS87mKwTQnw7M0RxYdDAOPnczCJPdpXzMY6rXxfZgn0R-ohNScWrB5H6erdSdd1Cx_rFYVlDMY5uVm_yYdmATurWG6cUsMnVmiCveGnQ8tW5iSCD2nSdoc-qGCiXlIibOcg7G7tyf6Xe5AdR0tEUMPcS-1IDBCHU39EpPDKqGrJ8cYmnsUA75RoLffCzOs-_UB-QqOKVahT-MTQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDNVpJQsHSQD04TVY0EUMcyq2wGolmjLRmxVBJ9ga1_WMzH6KUFNGH9Y2Cfsmwu9-8yHC2qecmpH_7-FFscUmgW2kq45GM0oIDObepm1rrrfGCap_FyOrddaLaXE8r4kdMJ-ZpzQ9W9-FtObvbzRi2Ea7_stQxwy3sn9DrYFjD2Z9dM4EOR0jeADMVzi9g_y4m7CFH9gd0YqYw2Ep8WWfiuEfmD9ml0_MCPTlVkANXE24aq5WNt0NM1MWWobIKB-0amy-tECTwYX8Y",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBNKN6BQ3iF0i0ltdnsPRzT0jELaQ9nLFnv13j79WQlrUfb3QHPU3DJKfD1xrj_9O3E1rgTSLfAawbFEz8ONbOZQd6M8DpACMjhRDW3mWIo7SaT5ahhMe2MHSReV8w-0xp6-DjqzflsWLQdz2M1uUxbG4_-o8yY61F_JSXWjM83MZZtKRemziHdmajYMpOLVN2truFLL7C9GpgzCCTngp69SKF7AO0S15pTshrfQam4lss9kevB5blscee7dyoRkxQxrfqnJXRFSSI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAOhcfHFzMhf4I5YUuepMVOZV69iEaQJv0_Uzl4DMhXJsySQ_CKDGf4UnoRvXC0M2uyMqW5pmgt-jfHvqjEnCcgw9vm-gO_nIZ0fdFtNzAdxz341S9xkR-If_AlaKd7nM8ntbu_mr84XtRzN2nFqhQfsKuvPtUh4nVp7qt_04QlmZkSHn93VVQWRQfVZD2Af2MhGsYblhD6tlTIBl4UQJvzqtvjwl8nwWSX3j7xmqC4nDWsWOu8Umgbge_UAmOxNYyzC45bLGYY6WY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAW3u1g6WM05UXRJkBM-ZTa6qbW6LuLamdD29yQi2VILxpQWxzeanyddtmHZe4ZD-QL_T3fQQJV5NjwhkQZwazPGAIw1S-AdUin4xp7j9gzbpVyADM8lEfSKSMY7WtOMBcd9SOBYrY4TRAco-kOd4qUsqd3M0iIbzmtysFQ6Tr0cw1t26HeGcdjPFi_uEFfLriIOhBXDQ-kcKEKY1ePWDk3NuR1BqrB3c97Mj5PrkuHxLIGT_vEtaqy1hixyvZgnzWCPN29pT78cjI"
];

export const MOCK_POSTS: Post[] = [
  {
    id: "p1",
    user: MOCK_USERS.catlover22,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA3Zyk1lZdhd95W7tkr4q90HKnqIsKbFAA2IXjSSjHzV5_DiA28CLfcCK8x9N6YmdHtCa_B0UXMbqXi2BIx7HZLhPY6joR3w6Ac1tcimBXUnWRGJ3h3daiqaO17AsauJMEL6cDjR_hx8BPnkKKLiX9kC-jSocNRp5oz35Ld34cfpvkNofvxbHpAzZQVXc4lgDDtp7EMwLi6rDAcY-7_o72vFNmeqCNDVNteGNr7aHyeNrSzY-4XLzw6z08r8uMdl44-wk4UaBTW4N0",
    caption: "Just another manic monday 🐱",
    likes: 89,
    commentsCount: 12,
    timestamp: "2h ago",
    tags: ["catlife", "mondayblues"],
  },
  {
    id: "p2",
    user: MOCK_USERS.golden_days,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCaf8oHgZbJcm3t3P_yfzn8nmSx7w3RowaKnx3VhdKj90GkdG8wnpUu9danlQ43bMnUK8-9zKhiGBT1N3V3dcGUtt6XMILCR9fgHeeoLS98TgP3stJDa3lFFmUg7-996EfpmSTVtyBpbXtYcqGYDLYOtSdMsm3wxNiuUxNNJ119EvPwhWGT2s_3VB7cKesVMKcgWLmooGksjuzXQw6YPgq-BUqtUNnG0AgSadFzH5mmERMhEYQFrj-Ypk6KkYdQ8xqAku56r3oBThA",
    caption: "Flower power! 🌸",
    likes: 245,
    commentsCount: 34,
    timestamp: "4h ago",
    tags: ["goldenretriever", "spring"],
  },
  {
    id: "p3",
    user: MOCK_USERS.doggo_life,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA3UuH5uIma4N7V1fKy3nbH53qFPocN4zXVWfY_OfB8KIvYrgaJSXeV3WTzXUoAL1TIs5xDUZB1CwpBjL95wZf1g7GcF1WGjwgxuqJsLdgFubUEdHVPPx10DTgz572E2pyw2CyHLQPoGiRas5ZGtROYwT_gARR-DDpPMnuJk4GwNCrCMAWvKau7TBv3RbJYydFBIN_wKGQeE0Ty9b4FzyKhBHhKzjPUE4zS464Yt8zXLqcOKm0utbYVyLaTTDFowe6pjM54MlnkY_g",
    caption: "Rain rain go away 🌧️",
    likes: 120,
    commentsCount: 8,
    timestamp: "5h ago",
    tags: ["corgi", "raincoat"],
  },
  {
    id: "p_detail_1",
    user: MOCK_USERS.bella,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBKUwNGpryyV13XMmquJAha2rN8GPzqni0Dbnu6wLjDmXtSjSMfYM5mPrZhY1-CUMUukJ_MGkUNJKOM8ucvrkmwytOkwvHq3tIqNRrR5ZpHJAXyhusC4yAP3poS6YuK6keXHNChzw0IsWhG7xErU2fv2xGab_HHkazzKkqy0IGl6IHwy5m5CHndy6-fiNNB3snIotiFg3Ij_9our-eGMKpM6REAks1ERQRuBJ9j5QEbun8j03ZvkmN5_nubQa8l6y9-VmhHK1eKxpE",
    caption: "Enjoying the sunny day in the flower fields! #beaglelife #dogsofinstagram #spring",
    likes: 1234,
    commentsCount: 56,
    timestamp: "2 hours ago",
    tags: ["beaglelife", "dogsofinstagram", "spring"],
    comments: [
      {
        id: "c1",
        user: MOCK_USERS.max,
        text: "What a beautiful photo! Looks like so much fun.",
        timestamp: "1h ago",
      },
      {
        id: "c2",
        user: { id: "u99", username: "luna_cat", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzkMmcBxHRkFDo4aQmPyuhxYsfjZbfWnXhrEhpZVfSV3FPbdEPunFzwoH2qf_8GSj0gMySad00f9wo70-UHT7QKFrht-UXC_91aBzNSPsHe64CA1COXE8hqZY0oX1_NlMuAzE3jnKg-EW16xDdbhOrOKOzBPuPriR4ULMnbA3zO6daO8Ep3R9lApPVivRbIUxF9DOLbtXtoCsEyNbUuFCTCHZ1JLeacgMip2cSG8Zz0zw29xbisxd6ShEAknKIP72nU9WtGiFpvP4" },
        text: "So cute! Sending purrs from my window sill. 🐾",
        timestamp: "30m ago",
      },
    ],
  },
];
