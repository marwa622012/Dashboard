import Image from 'next/image';
import PageShell from '@/components/PageShell/PageShell';

export default function VirtualReality() {
    return (
        <PageShell title="Virtual Reality">
            <h5 className="mb-1">Virtual Reality</h5>
            <p className="text-secondary mb-4">A placeholder page, built to the same layout as the dashboard.</p>
            <Image
                src="/images/images/carousel-1.jpg"
                alt="Illustration of a virtual reality scene"
                className="rounded-4 w-100"
                width={1200}
                height={800}
                style={{ maxHeight: '45vh', objectFit: 'cover' }}
            />
        </PageShell>
    );
}
