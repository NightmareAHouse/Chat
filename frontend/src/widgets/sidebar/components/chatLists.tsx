import { Avatar, AvatarFallback } from "@/components/ui/avatar.tsx"
import { Typography } from "@/components/ui/typography"
import { cn } from "cn"
import { NavLink } from "react-router-dom"

export default function ChatLists() {
  const testCount = [1, 2, 3, 4, 5]

  return (
    <div className="flex flex-col gap-1">
      {testCount.map((_item, i) => (
        <NavLink
          key={i}
          to={`/chat/${i}`}
          className={({ isActive }) =>
            cn(
              "flex items-center justify-between rounded-lg p-3",
              isActive ? "bg-muted" : "hover:bg-muted/40"
            )
          }
        >
          <div className="flex gap-3">
            <Avatar className="size-10">
              <AvatarFallback>Ча</AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <Typography as="h5">Частный чат</Typography>

              <Typography as="label" color="muted">
                Салам алейкум!
              </Typography>
            </div>
          </div>
        </NavLink>
      ))}
    </div>
  )
}
