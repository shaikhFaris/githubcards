import Card from "../components/Card";
import Download from "../components/Download";
import { baseAxios } from "@/axios/baseAxios";

interface CardDetails {
  twt_username: string;
  bio: string;
  followers: number;
  following: number;
  repos: number;
  stars: number;
  company: string;
  gists: number;
}

export default async function page({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const username = (await params).username;
  console.log(username);

  const cardData: CardDetails = {
    twt_username: "xxxx",
    bio: "xxxx",
    followers: 0,
    following: 0,
    repos: 0,
    stars: 0,
    company: "xxxx",
    gists: 0,
  };

  try {
    const data = (await baseAxios.get(`/${username}`)).data;
    console.log(data);

    cardData.followers = data.followers;
    cardData.following = data.following;
    cardData.bio = data.bio;
    cardData.repos = data.public_repos;
    cardData.gists = data.public_gists;
    cardData.twt_username = data.twitter_username;

    let stars: number = 0,
      reposUrl: string;

    reposUrl = data.repos_url;

    const repData = (await baseAxios.get(`/${username}/repos`)).data;

    if (repData.length > 0) {
      repData.map((el: any) => {
        stars += el.stargazers_count;
      });
    }
    cardData.stars = stars;

    console.log(cardData);
  } catch (error) {
    console.log(error);
  }
  return (
    <div>
      <div className="min-h-screen flex items-center gap-20 flex-wrap justify-center">
        <Card />
        <Download />
      </div>
    </div>
  );
}
