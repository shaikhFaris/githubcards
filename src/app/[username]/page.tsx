import { AxiosError } from "axios";
import Card from "../../components/Card";
import Download from "../../components/Download";
import { baseAxios } from "@/axios/baseAxios";

export interface CardDetails {
  twt_username: string;
  bio: string;
  followers: number;
  following: number;
  repos: number;
  stars: number;
  company: string;
  gists: number;
  username: string;
}

export default async function page({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const username = (await params).username;

  const cardData: CardDetails = {
    twt_username: "xxxx",
    bio: "xxxx",
    followers: 0,
    following: 0,
    repos: 0,
    stars: 0,
    company: "xxxx",
    gists: 0,
    username: "xxxx",
  };

  try {
    const data = (await baseAxios.get(`/${username}`)).data;
    cardData.followers = data.followers;
    cardData.following = data.following;
    cardData.bio = data.bio || "no bio";
    cardData.repos = data.public_repos;
    cardData.gists = data.public_gists;
    cardData.twt_username = data.twitter_username || "xxxx";
    cardData.company = data.company || "xxxx";
    cardData.username = data.login;

    let stars: number = 0;
    // const reposUrl: string = data.repos_url;

    const iteration =
      Math.trunc(data.public_repos / 100) > 1
        ? Math.trunc(data.public_repos / 100) + 1
        : 1;
    console.log("iteration: ", iteration);

    for (let i = 1; i <= iteration; i++) {
      const repData = (await baseAxios.get(`/${username}/repos?per_page=100&page=${i}`))
        .data;

      if (repData.length > 0) {
        // eslint-disable-next-line
        repData.map((el: any) => {
          stars += el.stargazers_count;
        });
      }
    }
    cardData.stars += stars;

    // console.log(cardData);
  } catch (err: unknown) {
    const error = err as AxiosError;
    // console.log(error);
    if (error.response?.status === 404) {
      return (
        <div className="min-h-screen flex items-center gap-20 flex-wrap justify-center">
          <h3 className="text-2xl">Could Not Find User</h3>
        </div>
      );
    } else {
      return (
        <div className="min-h-screen flex items-center gap-20 flex-wrap justify-center">
          <h3 className="text-2xl">Some error occured</h3>
        </div>
      );
    }
  }

  return (
    <div>
      <div className="min-h-screen flex flex-col md:flex-row items-center gap-5 md:gap-10 lg:gap-20 justify-center">
        <Card cardData={cardData} />
        <Download />
      </div>
    </div>
  );
}
