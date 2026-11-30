// Home ?v=opening: the opening as a brand surface (masaha's ADR 0022, point 4; decisions/Home.md). Everything
// below the search is Home's own; the opening's words are production's catalogue's.
const { DirectionProvider, Input, Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction, Alert, AlertTitle, AlertDescription, AlertAction, EmptyState, SearchIcon, ChevronEndIcon, ArrowEndIcon } = window.MasahaDesignSystem;
const M = window.MASAHA;

const spacesLabel = (n) => n === 1 ? tr("مساحة واحدة", "1 space") : n === 2 ? tr("مساحتان", "2 spaces") : LANG === 'en' ? `${n} spaces` : n <= 10 ? `${n} مساحات` : `${n} مساحة`;

function HomeScreen() {
  const [theme, setTheme] = useTheme();
  const [state, setState] = React.useState(pageParams.get('state') || 'ready');
  const near = useNearMe();
  const toPick = () => { location.href = carryParams('Directory.html?view=map&pick=1'); };
  const user = getUser();
  const favs = useFavourites();
  // U1: Home no longer narrows the Strip to one governorate.
  const areas = M.governorates.flatMap((g) => g.areas.map((a) => ({ a, g, n: M.spaces.filter((s) => s.area === a.id).length }))).filter((x) => x.n > 0);
  const retry = () => { setState('loading'); setTimeout(() => setState('ready'), 1200); };
  const nearest = near.coords ? M.spaces.map((s) => ({ s, km: M.distanceKm(near.coords, s) })).sort((a, b) => a.km - b.km).slice(0, 3) : null;
  const openSpaces = state === 'empty' ? [] : M.spaces.filter((s) => openNow(s)).map((s) => ({ s }));
  const items = nearest || openSpaces;
  const title = nearest ? tr("الأقرب إليك", "Nearest to you") : tr("مفتوحة الآن", "Open now");
  const allHref = nearest ? 'Directory.html?near=1' + locPass() : 'Directory.html?open=1';

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader current="home" theme={theme} setTheme={setTheme} />
      <main className="flex w-full flex-1 flex-col">
        {/* The opening: the title and the line on the brand surface, the search in a card over its lower edge. */}
        <section className="opening-ground">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 md:px-8">
            <h1 className="text-heading-1 md:text-display">{tr("اعثر على مساحة عمل في قطاع غزة", "Find a workspace in the Gaza Strip")}</h1>
            <p className="max-w-2xl text-body">{tr("ساعات العمل والأسعار والحالة المباشرة لمساحات العمل المشتركة، في مكان واحد.", "Opening hours, prices and live status of coworking spaces, in one place.")}</p>
          </div>
        </section>
        <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
          <form action="Directory.html" className="opening-search flex flex-col gap-2 md:flex-row md:items-center" role="search">
            <Input name="q" aria-label={tr("ابحث عن مساحة", "Search for a space")} placeholder={tr("اسم المساحة أو المنطقة", "Space name or area")} startIcon={<SearchIcon />} className="md:flex-1" />
            <Button type="submit" className="opening-submit w-full md:w-auto">{tr("بحث", "Search")}</Button>
          </form>
        </div>
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 py-10 md:px-8">
        <section className="flex flex-col gap-4" aria-labelledby="spaces-title" aria-busy={state === 'loading'}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h2 id="spaces-title" className="text-heading-2">{title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <NearMeButton near={near} on={!!near.coords} />
              <Button variant="link" asChild><a href={allHref}>{tr("عرض الكل", "View all")}<ChevronEndIcon /></a></Button>
            </div>
          </div>
          {/* U2: on Home «اختر منطقتك» is answered here, by the area section below. Home has no
              map, so placing or changing a pin happens on the Directory's. */}
          <LocationStatus near={near} sorting={!!near.coords}
            onPickOnMap={toPick} onChangePick={toPick}
            onChooseArea={() => { const h = document.getElementById('areas-title'); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.focus({ preventScroll: true }); }} />
          {state === 'loading' && <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <SpaceCardSkeleton key={i} />)}</div>}
          {state === 'error' && (
            <Alert variant="destructive">
              <AlertTitle>{tr("تعذّر تحميل المساحات", "Couldn’t load spaces")}</AlertTitle>
              <AlertDescription>{tr("تحقّق من اتصالك بالإنترنت ثم حاول مرة أخرى.", "Check your internet connection and try again.")}</AlertDescription>
              <AlertAction><Button variant="outline" size="sm" onClick={retry}>{tr("إعادة المحاولة", "Try again")}</Button></AlertAction>
            </Alert>
          )}
          {(state === 'ready' || state === 'empty') && (items.length ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(({ s, km }) => <SpaceCard key={s.id} space={s} km={km} action={user && <HeartButton space={s} on={favs.has(s)} onToggle={favs.toggle} />} />)}</div>
          ) : (
            <Card>
              <EmptyState icon={<SearchIcon />} title={tr("لا توجد مساحات مفتوحة الآن", "No spaces open right now")} titleAs="h3" description={tr("قد تكون المساحات مغلقة في هذا الوقت. تصفّح كل المساحات لمعرفة ساعات عملها.", "Spaces may be closed at this time. Browse all spaces to see their hours.")}>
                <Button variant="outline" asChild><a href="Directory.html">{tr("تصفّح كل المساحات", "Browse all spaces")}</a></Button>
              </EmptyState>
            </Card>
          ))}
        </section>

        {/* U1: the areas that have spaces, across the Strip, each with its governorate; then all of them. */}
        <section className="flex flex-col gap-4" aria-labelledby="areas-title">
          <h2 id="areas-title" tabIndex={-1} className="text-heading-2">{tr("تصفّح حسب المنطقة", "Browse by area")}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {areas.map(({ a, g, n }) => (
              <a key={a.id} href={`Directory.html?area=${a.id}`} className="block rounded-xl text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <Card className="h-full transition-colors hover:bg-accent">
                  <CardHeader>
                    <CardTitle>{a.name}</CardTitle>
                    <CardDescription>{g.name} · {spacesLabel(n)}</CardDescription>
                    <CardAction><ArrowEndIcon className="size-5 text-muted-foreground" aria-hidden="true" /></CardAction>
                  </CardHeader>
                </Card>
              </a>
            ))}
            <a href="Directory.html" className="block rounded-xl text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <Card className="h-full transition-colors hover:bg-accent">
                <CardHeader>
                  <CardTitle>{tr("كل المناطق", "All areas")}</CardTitle>
                  <CardDescription>{tr("قطاع غزة", "The Gaza Strip")} · {spacesLabel(M.spaces.length)}</CardDescription>
                  <CardAction><ArrowEndIcon className="size-5 text-muted-foreground" aria-hidden="true" /></CardAction>
                </CardHeader>
              </Card>
            </a>
          </div>
        </section>

        <section aria-labelledby="owner-title">
          <Card className="bg-muted">
            <CardHeader>
              <CardTitle id="owner-title">{tr("هل تدير مساحة عمل؟", "Do you run a coworking space?")}</CardTitle>
              <CardDescription>{tr("تواصل معنا لإضافة مساحتك وتحديث ساعاتها وأسعارها وحالتها المباشرة.", "Contact us to add your space and keep its hours, prices and live status up to date.")}</CardDescription>
            </CardHeader>
            <CardContent><Button variant="outline" className="w-full md:w-auto md:self-start" asChild><a href="About.html#owners">{tr("تواصل معنا", "Contact us")}</a></Button></CardContent>
          </Card>
        </section>
        </div>
      </main>
      <SiteFooter />
      <PageToaster />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('ds-root')).render(<DirectionProvider dir={DIR}><HomeScreen /></DirectionProvider>);
