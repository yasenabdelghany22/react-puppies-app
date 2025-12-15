import {Heart, Loader, LoaderCircle} from "lucide-react";
import {Dispatch, SetStateAction, use, useState} from "react";
import type {Puppy} from "../types";
import {LikedContext} from "../context/liked-context";
import {toggleLikedStatus} from "../quieries";

export function LikeToggle({ puppy, setPuppies }:{
    puppy: Puppy,
    setPuppies: Dispatch<SetStateAction<Puppy[]>>;
}) {
    // const {liked, setLiked} = use(LikedContext);
    const [pending, setPending] = useState<boolean>(false);
    return (
        <button className="group" onClick={ async () => {
            setPending(true);
            const updatedPuppy = await toggleLikedStatus(puppy.id);
            setPuppies((prevPuppies) => {
                return prevPuppies.map(existingPuppy => existingPuppy.id === puppy.id ? updatedPuppy : existingPuppy);
            });
            setPending(false);
        }}>
            {
                pending
                    ? <LoaderCircle className="animate-spin stroke-slate-300" />
                    : (<Heart className={
                        puppy.likedBy.includes(1)
                            ? "fill-pink-500 stroke-none"
                            : "stroke-slate-200 group-hover:stroke-slate-300"
                    } />)
            }
            </button>
    )
}