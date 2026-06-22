import type { Notification } from "../types/notification";

import MarkAvatarImage from "../assets/images/avatar-mark-webber.webp";
import AngelaAvatarImage from "../assets/images/avatar-angela-gray.webp";
import JacobAvatarImage from "../assets/images/avatar-jacob-thompson.webp";
import RizkyAvatarImage from "../assets/images/avatar-rizky-hasanuddin.webp";
import KimberlyAvatarImage from "../assets/images/avatar-kimberly-smith.webp";
import NathanAvatarImage from "../assets/images/avatar-nathan-peterson.webp";
import AnnaAvatarImage from "../assets/images/avatar-anna-kim.webp";
import ChessImage from "../assets/images/image-chess.webp";

// Uygulamada gosterecegimiz ornek bildirim verileri.
const notifications: Notification[] = [
  {
    id: 1,
    name: "Mark Webber",
    text: "reacted to your recent post",
    postTitle: "My first tournament today!",
    time: "1m ago",
    read: false,
    avatar: MarkAvatarImage,
    kind: "reaction",
  },
  {
    id: 2,
    name: "Angela Gray",
    text: "followed you",
    time: "5m ago",
    read: false,
    avatar: AngelaAvatarImage,
    kind: "follow",
  },
  {
    id: 3,
    name: "Jacob Thompson",
    text: "has joined your group",
    groupName: "Chess Club",
    time: "1 day ago",
    read: false,
    avatar: JacobAvatarImage,
    kind: "group-join",
  },
  {
    id: 4,
    name: "Rizky Hasanuddin",
    text: "sent you a private message",
    message:
      "Hello, thanks for setting up the Chess Club. I've been a member for a few weeks now and I'm already having lots of fun and improving my game.",
    time: "5 days ago",
    read: true,
    avatar: RizkyAvatarImage,
    kind: "message",
  },
  {
    id: 5,
    name: "Kimberly Smith",
    text: "commented on your picture",
    time: "1 week ago",
    read: true,
    avatar: KimberlyAvatarImage,
    picture: ChessImage,
    kind: "comment",
  },
  {
    id: 6,
    name: "Nathan Peterson",
    text: "reacted to your recent post",
    postTitle: "5 end-game strategies to increase your win rate",
    time: "2 weeks ago",
    read: true,
    avatar: NathanAvatarImage,
    kind: "reaction",
  },
  {
    id: 7,
    name: "Anna Kim",
    text: "left the group",
    groupName: "Chess Club",
    time: "2 weeks ago",
    read: true,
    avatar: AnnaAvatarImage,
    kind: "group-leave",
  },
];

export default notifications;
