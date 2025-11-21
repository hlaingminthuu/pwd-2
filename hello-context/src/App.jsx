import { useApp} from "./AppProvider";

function Title() {
    const count = useApp();
    return <h1>Context( {count})</h1>;
}

function Header() {
    return (
        <div>
            <Title />
        </div>
    )
}

export default function App() {

    return <div>
        <Header />
    </div>
}

// function Title({count}) {
//     return <h1>Context({count})</h1>
// }

// function Header({count}) {
//     return (
//         <div>
//             <Title count={count}/>
//         </div>
//     );
// }

// export default function App() {
//     const count = 10;
//     return <div>
//         <Header count={count} />
//     </div>
// }