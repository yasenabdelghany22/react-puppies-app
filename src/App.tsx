import PageWrapper from "./components/PageWrapper";
import Container from "./components/Container";
import Header from "./components/Header";
import {Search} from "./components/Search";
import {ShortList} from "./components/ShortList";
import {PuppiesList} from "./components/PuppiesList";
import {PuppyForm} from "./components/PuppyForm";
import {Suspense, use, useState} from "react";
import {Puppy} from "./types";
import {LoaderCircle} from "lucide-react";
import {getPuppies} from "./quieries";
import {ErrorBoundary} from "react-error-boundary";

export default function App() {
    return (
        <PageWrapper>
            <Container>
                <Header />
                <ErrorBoundary fallbackRender={({error}) =>
                    <div className="mt-12 bg-red-100 p-6 shadow ring ring-black/5">
                        <p className="text-red-500">{error.message}: {error.details}</p>
                    </div>
                }>
                    <Suspense fallback={
                        <div className="mt-12 bg-white p-6 shadow ring ring-black/5">
                            <LoaderCircle className="animate-spin" />
                        </div>
                    }>
                        <Main />
                    </Suspense>
                </ErrorBoundary>
            </Container>
        </PageWrapper>
    )
}

const puppyPromise = getPuppies();

function Main() {
    const apiPuppies = use(puppyPromise);
    // const [liked, setLiked] = useState<Puppy["id"][]>([1, 3, 4]);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [puppies, setPuppies] = useState<Puppy[]>(apiPuppies);
    return (
        <main>
            {/*<LikedContext value={{liked, setLiked}}>*/}
                <div className="mt-24 grid gap-8 sm:grid-cols-2">
                    <Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                    <ShortList puppies={puppies} setPuppies={setPuppies} />
                </div>
                <PuppiesList puppies={puppies} searchQuery={searchQuery} setPuppies={setPuppies} />
            {/*</LikedContext>*/}
            <PuppyForm puppies={puppies} setPuppies={setPuppies} />
        </main>
    )
}


