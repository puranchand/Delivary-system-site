import { ScreenLoader } from "@/components";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";

const LoaderWrapper = (props:any) => {
    const { isLoading } = useSelector((state: RootState) => state.auth)

    if (isLoading) {
        return (
            <ScreenLoader />
        )
    }
    return props.children;
}

export default LoaderWrapper;