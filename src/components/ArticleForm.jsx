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
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <input
        ref={titleRef}
        defaultValue={initial?.title}
        required
        maxLength={200}
        placeholder="Titre"
        className="input"
    />
    <textarea
        ref={contentRef}
        defaultValue={initial?.content}
        required
        rows={5}
        placeholder="Contenu"
        className="input"
    />
    <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
            type="checkbox"
            ref={publicRef}
            defaultChecked={initial?.visibility === 'PUBLIC'}
            className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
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