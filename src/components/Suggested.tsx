import { getRandomUsers } from "@/actions/user.action";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Link from "next/link";
import { Avatar, AvatarImage } from "./ui/avatar";
import FollowButton from "./FollowButton";

async function Suggested() {
  const users = await getRandomUsers();

  if (users.length === 0) return null;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Suggested</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex gap-2 items-center justify-between"
            >
              <div className="flex items-center gap-1">
                <Link href={`/profile/${user.usename}`}>
                  <Avatar>
                    <AvatarImage src={user.image ?? "/avatar/png"} />
                  </Avatar>
                </Link>
                <div className="text-sm">
                  <Link href={`/profile/${user.usename}`}>{user.name}</Link>
                  <p className="text-muted-foreground">{user.usename}</p>
                  <p className="text-muted-foreground">
                    {user._count.followers} followers
                  </p>
                </div>
              </div>
              <FollowButton userId={user.id} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default Suggested;
