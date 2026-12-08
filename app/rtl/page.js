import PageShell from '@/components/PageShell/PageShell';

export default function Rtl() {
    return (
        <PageShell title="RTL">
            <div dir="rtl" lang="ar">
                <h5 className="mb-1">من اليمين للشمال</h5>
                <p className="text-secondary mb-4">صفحة تجريبية بتعرض النصوص العربية في اتجاه من اليمين للشمال.</p>
                <div className="row">
                    <div className="col-12 col-md-4 mb-3">
                        <label htmlFor="rtl-name">الاسم</label>
                        <input id="rtl-name" className="rounded w-100 border p-2 border-secondary mt-2" type="text" placeholder="اكتب الاسم" />
                    </div>
                    <div className="col-12 col-md-4 mb-3">
                        <label htmlFor="rtl-email">البريد الإلكتروني</label>
                        <input id="rtl-email" className="rounded w-100 border p-2 border-secondary mt-2" type="email" placeholder="name@example.com" dir="ltr" />
                    </div>
                    <div className="col-12 col-md-4 mb-3">
                        <label htmlFor="rtl-city">المدينة</label>
                        <input id="rtl-city" className="rounded w-100 border p-2 border-secondary mt-2" type="text" placeholder="القاهرة" />
                    </div>
                </div>
                <button className="border-0 mt-2 bg-success text-white bg-gradient rounded-3 px-5 py-2" type="button">حفظ</button>
            </div>
        </PageShell>
    );
}
