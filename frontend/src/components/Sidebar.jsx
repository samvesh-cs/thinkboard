import { NavLink } from "react-router";
import { StickyNote, Star, Trash,User } from "lucide-react";
import { useState } from "react";
const navItems = [
    {
        title: "Notes",
        icon: <StickyNote />,
        to: "/",
    },
    {
        title: "Favourite",
        icon: <Star />,
        to: "/",
    },
    {
        title: "Trash",
        icon: <Trash />,
        to: "/",
    },
];

export default function Sidebar() {

    const [active, setActive] = useState("Notes")
    return (
        <aside className="flex h-screen w-64 flex-col  bg-sidebar text-foreground border-r border-border p-2">
            
            <div className="mb-4 text-2xl px-3 py-2 text-green-400 font-bold">Thinkboard</div>

          
            <nav className="flex flex-col h-full gap-2 justify-between">
                <div>

                    {navItems.map((item) => (
                        <NavLink
                            key={item.title}
                            to={item.to}
                            end={item.to === "/"}
                            onClick={() => { setActive(item.title) }}
                            className={`rounded-md transition duration-200 px-3 py-2 text-xl  font-medium flex items-center gap-3
                        ${active === item.title
                                    ? "bg-background border border-border"
                                    : "hover:bg-background/50 hover:text-white"
                                }`
                            }
                        >

                            {item.icon}
                            {item.title}
                        </NavLink>
                    ))}
                </div>
                <div className="rounded-md transition duration-200 px-3 py-2 text-xl  font-medium flex items-center gap-3 hover:bg-background/50 "

                >   <User />
                    Account
                </div>
            </nav>

        </aside>
    );
}
