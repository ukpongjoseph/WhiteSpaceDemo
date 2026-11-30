import { useEffect } from "react"

type scrollRefreshProps = {
    component: React.JSX.Element
}

export default function ScrollRefreshComponent({ component }: scrollRefreshProps) {
    useEffect(() => {
        window.history.scrollRestoration='manual'
    }, [])
    return <>
        {component}
    </>
}