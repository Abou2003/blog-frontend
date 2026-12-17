import { useRef } from "react";

export default function ArticleForm({ initial, onSubmit, onCancel }) {
    const titleRef = useRef();
    const contentRef = useRef();
    const publicRef = useRef();

    async function handleSubmit(e) {
        e.preventDefault()
        const form = e.currentTarget

        await onSubmit({
            title: titleRef.current.value,
            content: contentRef.current.value,
            visibility: publicRef.current.checked ? 'PUBLIC' : 'PRIVATE',
        })

        if (!initial) form.reset()
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
            <input
                ref={titleRef}
                defaultValue={initial?.title}
                required
                maxLength={200}
                placeholder="Titre"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <textarea
                ref={contentRef}
                defaultValue={initial?.content}
                required
                rows={5}
                placeholder="Contenu"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                    type="checkbox"
                    ref={publicRef}
                    defaultChecked={initial?.visibility === 'PUBLIC'}
                />
                Article public
            </label>
            <div className="flex gap-2">
                <button type="submit" className="btn-primary">
                    {initial ? 'Enregistrer' : 'Publier'}
                </button>
                {initial && (
                    <button type="button" onClick={onCancel} className="btn-secondary">
                        Annuler
                    </button>
                )}
            </div>
        </form>
    )
}