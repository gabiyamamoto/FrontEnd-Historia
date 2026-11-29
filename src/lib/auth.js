import { auth, clerkClient } from "@clerk/nextjs/server";

//verificação feita no servidor: 401 sem login, 403 sem papel "admin"
//publicMetadata.role = "admin", configurado no painel do clerk

export async function verificarAdmin() {
    const { userId } = await auth();
    if(!userId) 
        return {
    autorizado: false,
    status: 401,
    mensagem: "Autenticação necessária.",
    };

    const client = await clerkClient();
    const user = await client.users.getUser(userId);
    if (user.publicMetadata.role !== "admin") {
        return {
            autorizado: false,
            status: 403,
            mensagem: "Você não tem permissão para esta operação.",
        };
    }
    return { autorizado: true };
}