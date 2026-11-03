


import SingleEntry from './SingleEntry.jsx'
export default function Entry({entries}){
    const toRender = entries.map((entry) =>{
        return(
            <SingleEntry
            key = {entry.id}
            entry = {entry}
            />
        )
    })
    return (
        <>
        {toRender}
        </>
    )
}