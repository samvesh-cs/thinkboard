import { NavLink } from "react-router";
import { StickyNote, Star, Trash, User } from "lucide-react";
import { useState } from "react";
const navItems = [
    {
        title: "Notes",
        icon: <StickyNote size={20} />,
        to: "/",
    },
    {
        title: "Favourite",
        icon: <Star size={20} />,
        to: "/",
    },
    {
        title: "Trash",
        icon: <Trash size={20} />,
        to: "/",
    },
];

export default function Sidebar() {

    const [active, setActive] = useState("Notes")
    return (
        <aside className="flex h-screen w-64 flex-col  bg-sidebar text-foreground border-r border-border p-2">

            <div className="mb-4 text-2xl px-3 py-2 font-bold">
                <span className="text-green-400 text-3xl">TB</span>
                Thinkboard
            </div>

            <nav className="flex flex-col h-full gap-2 justify-between">
                <div>

                    {navItems.map((item) => (
                        <NavLink
                            key={item.title}
                            to={item.to}
                            end={item.to === "/"}
                            onClick={() => { setActive(item.title) }}
                            className={`rounded-md tracking-tighter transition duration-100 ease-out px-4 py-2 text-base  font-medium flex items-center gap-3
                        ${active === item.title
                                    ? "bg-green-400/20 "
                                    : "hover:bg-green-400/5 "
                                }`
                            }
                        >
                            {item.icon}
                            {item.title}
                        </NavLink>
                    ))}
                </div>
                <div className="rounded-md transition duration-200 px-3 py-2 text-xl  font-medium flex items-center gap-3 hover:bg-green-400/5 "

                >   <User />
                    Account
                </div>
            </nav>

        </aside>
    );
}
