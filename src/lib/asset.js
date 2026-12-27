// Address of a file in /public, wherever the site is hosted.
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");
