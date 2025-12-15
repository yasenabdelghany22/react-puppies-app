import {Puppy} from "../types";
import {Heart, LoaderCircle, X} from "lucide-react";
import {toggleLikedStatus} from "../quieries";
import {Dispatch, SetStateAction, useState} from "react";


export function ShortList( {puppies, setPuppies }: {
    puppies: Puppy[],
    setPuppies: Dispatch<SetStateAction<Puppy[]>>
}  ){
    return (
        <div>
            <h2 className="flex items-center gap-2 font-medium">
                <span>Your shortlist</span>
                <Heart className="fill-pink-500 stroke-pink-500" />
            </h2>
            <ul className="mt-4 flex flex-wrap gap-4">
                {
                    puppies
                        .filter(puppy => puppy.likedBy.includes(1))
                        .map(puppy => (
                            <List key={puppy.id} puppy={puppy} setPuppies={setPuppies} />
                    ))
                }

            </ul>
        </div>
    )
}

function List( {puppy, setPuppies }: {
    puppy: Puppy;
    setPuppies: Dispatch<SetStateAction<Puppy[]>>
} ) {
    // const {liked, setLiked} = useLiked();
    return (
        <li className="relative flex items-center overflow-clip rounded-md bg-white shadow-sm ring ring-black/5 transition duration-100 starting:scale-0 starting:opacity-0">
            <img
                height={32}
                width={32}
                alt="Chase"
                className="aspect-square w-8 object-cover"
                src={puppy.imageUrl}
            />
            <p className="px-3 text-sm text-slate-800">{puppy.name}</p>
            <DeleteButton puppy={puppy} setPuppies={setPuppies} />
        </li>
    )
}

function DeleteButton({puppy, setPuppies} : {puppy: Puppy, setPuppies?: Dispatch<SetStateAction<Puppy[]>>}) {
    const [pending, setPending] = useState<boolean>(false);
    return (
        <button className="group h-full border-l border-slate-100 px-2 hover:bg-slate-100" disabled={pending} onClick={ async () => {
            setPending(true);
            const updatedPuppy = await toggleLikedStatus(puppy.id);
            setPuppies((prevPuppies) => {
                return prevPuppies.map(existingPuppy => existingPuppy.id === puppy.id ? updatedPuppy : existingPuppy)
            });
            setPending(false);
        }}>
            {pending
                ? (<LoaderCircle className="size-4 animate-spin stroke-slate-300" />)
                : (<X className="size-4 stroke-slate-400 group-hover:stroke-red-400" />)
            }
        </button>
    )
}