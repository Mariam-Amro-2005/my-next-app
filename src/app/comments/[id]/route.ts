import { comments } from "../data"

export async function GET( 
    _request: Request, 
    { params }: { params: Promise<{id: string}> } 
){
    const { id } = await params;
    const comment = comments.find((comment) => comment.id === parseInt(id));
    return Response.json(comment);
}

export async function PATCH(
    request: Request, 
    { params }: { params: Promise<{id: string}>  }
) {
    const { id }  = await params;
    const body = await request.json();
    const { text } = body;

    const index = comments.findIndex((comment) => comment.id === parseInt(id));
    if (index !== -1) {
        comments[index].text = text;
        return Response.json(comments[index]);
    }
    return new Response("Not Found", { status: 404 });
}

export async function DELETE(
    _request: Request,
    { params }: { params: Promise<{id: string}> }
    ){
        const { id } = await params;
        const index = comments.findIndex((comment) => comment.id === parseInt(id));
        if (index !== -1 ){
            const deletedCommnet = comments[index];
            comments.splice(index, 1);
            return Response.json(deletedCommnet);
        }
        return new Response("Not Found", { status: 404 });
    }
