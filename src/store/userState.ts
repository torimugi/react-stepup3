import { atom } from "recoil";

// ユーザー情報の型を定義すると、より安全で分かりやすくなります（推奨）
interface UserInfo {
  id: number | null; // idの実際の型に合わせてください (例: number, string)
  name: string;
  isAdmin: boolean;
}

const userState = atom<UserInfo>({
  key: "userState",
  // defaultに管理したい全てのプロパティとその初期値を設定します
  default: {
    id: null,       // 初期値としてnullや0などを設定
    name: "",        // 初期値として空文字を設定
    isAdmin: false,
  },
});

export default userState;