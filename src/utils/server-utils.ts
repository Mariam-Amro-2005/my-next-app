import "server-only"

export const serverSideFunction =  () => {
    console.log(
        "server only operations"
    );
    return "server result";
}