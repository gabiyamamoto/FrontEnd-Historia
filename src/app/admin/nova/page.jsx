import FormNoticia from "@/components/Admin/FormNoticia";

export default function NovaNoticia() {
    return (
        <>
            <h1 style={{ marginBottom: "1.5rem", textTransform: "uppercase" }}>
                Nova notícia
            </h1>
            <FormNoticia />
        </>
    );
}