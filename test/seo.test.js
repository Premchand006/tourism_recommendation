const { app, request, resetDb, signUp, createDestination } = require("./helpers");

describe("Search engine support", () => {
  beforeEach(resetDb);
  afterEach(() => delete process.env.SITE_URL);

  it("serves robots.txt pointing at the sitemap", async () => {
    process.env.SITE_URL = "https://example.org/";
    const res = await request(app).get("/robots.txt").expect(200);
    expect(res.type).to.equal("text/plain");
    expect(res.text).to.include("Disallow: /api/");
    expect(res.text).to.include("Sitemap: https://example.org/sitemap.xml");
  });

  it("lists the home page and every destination in sitemap.xml", async () => {
    process.env.SITE_URL = "https://example.org";
    const goa = await createDestination({ name: "Goa & Beyond" });
    const res = await request(app).get("/sitemap.xml").expect(200);
    expect(res.type).to.equal("application/xml");
    expect(res.text).to.include("<loc>https://example.org/</loc>");
    expect(res.text).to.include(`<loc>https://example.org/destinations/${goa._id}</loc>`);
    expect(res.text).to.include("<image:loc>");
  });

  it("gives the home page a description, canonical link and structured data", async () => {
    process.env.SITE_URL = "https://example.org";
    await createDestination({ name: "Goa", featured: true });
    const res = await request(app).get("/").expect(200);
    expect(res.headers["x-robots-tag"]).to.equal(undefined);
    expect(res.text).to.include('<meta name="description"');
    expect(res.text).to.include('<link rel="canonical" href="https://example.org/">');
    expect(res.text).to.include('"@type":"WebSite"');
  });

  it("describes a destination page with Open Graph tags and TouristDestination data", async () => {
    const goa = await createDestination({ name: "Goa" });
    const res = await request(app).get(`/destinations/${goa._id}`).expect(200);
    expect(res.headers["x-robots-tag"]).to.equal(undefined);
    expect(res.text).to.include("<title>Goa, India: travel guide and best time to visit | Wanderlust</title>");
    expect(res.text).to.include('property="og:image"');
    expect(res.text).to.include('"@type":"TouristDestination"');
    expect(res.text).to.include('"@type":"BreadcrumbList"');
  });

  it("escapes markup inside structured data", async () => {
    const d = await createDestination({ name: "Goa</script><script>alert(1)</script>" });
    const res = await request(app).get(`/destinations/${d._id}`).expect(200);
    expect(res.text).to.not.include("</script><script>alert(1)");
  });

  it("keeps private and form pages out of the index", async () => {
    const login = await request(app).get("/login").expect(200);
    expect(login.headers["x-robots-tag"]).to.equal("noindex");
    expect(login.text).to.include('<meta name="robots" content="noindex">');
    const agent = await signUp("alice");
    const dash = await agent.get("/dashboard").expect(200);
    expect(dash.headers["x-robots-tag"]).to.equal("noindex");
  });
});
