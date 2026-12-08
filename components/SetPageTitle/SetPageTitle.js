'use client';
import { useEffect } from 'react';
import { usePageTitle } from '@/components/Context/PageTitleContext';

// Sets the navbar breadcrumb and the browser tab title for the current page.
export default function SetPageTitle({ title }) {
    const context = usePageTitle();

    useEffect(() => {
        if (!context) return;
        context.setPageTitle(title);
        document.title = `${title} | Argon Dashboard 2`;
    }, [context, title]);

    return null;
}
