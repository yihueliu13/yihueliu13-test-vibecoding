/**
 * i18n 訊息來源（單一真相來源 / single source of truth for display text）
 *
 * 依 design-system-governance skill 規則：
 *   "No display text in templates — all user-facing strings must come from the project's i18n source file."
 *
 * 未來要支援多語系時，這裡可換成依 locale 切換的物件結構。
 */

export const messages = {
  profile: {
    name: 'KAY',
    info: "Hi I'm Kay!",
  },
  social: {
    instagram: 'Instagram',
    medium: 'Medium',
    linkedin: 'Linkedin',
  },
  like: {
    idle: 'Like',
    withCount: (n: number) => `Like ${n}`,
  },
};
