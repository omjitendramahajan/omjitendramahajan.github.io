import { findings } from "./research";
import { useState, useEffect, useRef } from "react";
import {
  createTheme,
  responsiveFontSizes,
  ThemeProvider,
  CssBaseline,
  AppBar,
  Toolbar,
  Box,
  Stack,
  Container,
  Grid,
  Typography,
  Button,
  IconButton,
  Link,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ToggleButtonGroup,
  ToggleButton,
  Drawer,
  useMediaQuery,
  Breadcrumbs,
  Menu,
  MenuItem,
} from "@mui/material";
import { green } from "@mui/material/colors";
import {
  ArrowForward,
  Download,
  OpenInNew,
  ChevronRight,
  Close,
  Menu as MenuIcon,
  Home,
  ViewInAr,
} from "@mui/icons-material";
import { profile, sections, skills, historyItems } from "../content.js";
import { fibrePlate, demos, drawing, captions } from "../illustrations.js";
import { pages } from "./pages";
import Campus from "./Campus";
const extras = [
  {
    name: "CV",
    title: "Curriculum vitae",
    summary: profile.discipline,
    details: skills,
  },
  {
    name: "Contact",
    title: "Get in touch",
    summary: "Find me by email or on these platforms.",
    details: [],
  },
  {
    name: "My story",
    title: "Leadership and experience",
    summary: "Before Imperial, I worked in public service in Singapore.",
    details: historyItems.map((item) => [
      item.title + " (" + item.dates + ")",
      item.summary + " " + item.details[0][1],
    ]),
  },
];
const theme = responsiveFontSizes(
  createTheme({ palette: { primary: { main: green[800] } } }),
);
const topics = Object.keys(sections);
const row = {
  direction: "row",
  spacing: 1,
  flexWrap: "wrap",
  useFlexGap: true,
  alignItems: "center",
};
function CV() {
  return (
    <Button
      href={"/" + profile.cv}
      download
      variant="contained"
      startIcon={<Download />}
    >
      Download CV
    </Button>
  );
}
function Contacts() {
  return (
    <Stack {...row}>
      {[
        ["Email", "mailto:" + profile.email],
        ["LinkedIn", profile.linkedin],
        ["GitHub", profile.github],
        ["Medium", profile.medium],
      ].map(([label, url]) => (
        <Button key={label} href={url}>
          {label === "Email" ? profile.email : label}
        </Button>
      ))}
    </Stack>
  );
}
function TopicLinks({ local = false }) {
  return (
    <Stack component="nav" aria-label="Topics" {...row}>
      {topics.map((id) => (
        <Button key={id} href={local ? "#" + id : "/" + id + "/"}>
          {id}
        </Button>
      ))}
    </Stack>
  );
}
function Welcome() {
  return (
    <Container maxWidth="md" component="main" id="welcome">
      <Stack
        spacing={{ xs: 2, sm: 5 }}
        justifyContent="center"
        sx={{ minHeight: "100svh", py: { xs: 2, sm: 4 } }}
      >
        <Stack component="header" spacing={2}>
          <Typography variant="h4" component="h1">
            I’m {profile.name}, a research officer at A*STAR in Singapore
            helping neuroscientists understand how signals from the gut
            influence when a meal begins.
          </Typography>
          <Typography color="text.secondary">
            I track when mice start eating and how dopamine signals change
            around mealtimes. For my biomedical engineering thesis at Imperial
            College London, I combined MRI and microscopy to trace nerve fibres
            where they cross.
          </Typography>
        </Stack>
        <Grid container spacing={3}>
          {[
            [
              "portfolio",
              "Classic portfolio",
              "Read about my research, education and projects.",
            ],
            [
              "campus",
              "Interactive puzzle",
              "Rotate the campus and walk to each discovery.",
            ],
          ].map(([id, name, description], i) => (
            <Grid key={id} size={{ xs: 12, sm: 6 }}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardActionArea href={"#" + id} sx={{ height: "100%" }}>
                  <CardMedia
                    image="/assets/choices.webp"
                    sx={{
                      aspectRatio: "4/3",
                      maxWidth: { xs: 180, sm: 360 },
                      mx: "auto",
                      mt: { xs: 1, sm: 2 },
                      backgroundSize: "200% auto",
                      backgroundPosition: i ? "right center" : "left center",
                    }}
                  />
                  <CardContent>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      mb={1}
                    >
                      <Typography variant="h5" component="h2">
                        {name}
                      </Typography>
                      <ArrowForward color="primary" />
                    </Stack>
                    <Typography color="text.secondary">
                      {description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Stack
          component="footer"
          direction={{ sm: "row" }}
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
        >
          <TopicLinks />
          <Stack {...row}>
            <CV />
            <Button href="#contact">Contact</Button>
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
}
function Header({ section }) {
  const [anchor, setAnchor] = useState(null);
  const links = section ? topics : [...topics, "teaching", "contact"];
  const dismiss = () => setAnchor(null);
  return (
    <AppBar position="static" color="default">
      <Container>
        <Toolbar disableGutters sx={{ flexWrap: "wrap", gap: 1, py: 1 }}>
          <IconButton
            aria-label="Navigation"
            aria-haspopup="menu"
            aria-expanded={!!anchor}
            onClick={(e) => setAnchor(e.currentTarget)}
            sx={{ display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={anchor} open={!!anchor} onClose={dismiss}>
            <MenuItem component="a" href="/" onClick={dismiss}>
              Choose a view
            </MenuItem>
            {links.map((id) => (
              <MenuItem
                key={id}
                component="a"
                href={section ? "/" + id + "/" : "#" + id}
                onClick={dismiss}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </MenuItem>
            ))}
          </Menu>
          <IconButton
            sx={{ display: { xs: "none", md: "inline-flex" } }}
            href="/"
            aria-label="Choose a view"
          >
            <Home />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Om Mahajan
          </Typography>
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <TopicLinks local={!section} />
          </Box>
          {!section && (
            <Stack {...row} sx={{ display: { xs: "none", md: "flex" } }}>
              <Button href="#teaching">Teaching</Button>
              <Button href="#contact">Contact</Button>
            </Stack>
          )}
          <Button
            variant="outlined"
            href={"/#campus" + (section ? "/" + section : "")}
            startIcon={<ViewInAr />}
          >
            Puzzle world
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
function Plate() {
  return (
    <Box className="plate" dangerouslySetInnerHTML={{ __html: fibrePlate() }} />
  );
}
function Demo({ index, interactive = false }) {
  const [n, set] = useState(0);
  const [name, options] = demos[index];
  return (
    <Stack spacing={2} className={interactive ? "demo" : ""}>
      <Box className={"drawing diagram-" + index} data-state={n} aria-hidden>
        <svg
          viewBox="0 0 420 205"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          dangerouslySetInnerHTML={{ __html: drawing(index) }}
        />
      </Box>
      {interactive && (
        <>
          <Typography variant="subtitle1">{name}</Typography>
          <ToggleButtonGroup
            color="primary"
            exclusive
            size="small"
            value={n}
            onChange={(_, v) => v !== null && set(v)}
            aria-label={name}
          >
            {options.map((o, i) => (
              <ToggleButton key={o} value={i}>
                {o}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <Typography role="status" variant="body2">
            {captions[index][n]}
          </Typography>
        </>
      )}
    </Stack>
  );
}
function Details({ items }) {
  return items.map(([label, text]) => (
    <Box key={label}>
      <Typography variant="subtitle1" component="h3">
        {label}
      </Typography>
      <Typography color="text.secondary">{text}</Typography>
    </Box>
  ));
}
function External({ item }) {
  return item.url ? (
    <Box>
      <Button
        href={item.url}
        target="_blank"
        rel="noopener"
        endIcon={<OpenInNew />}
      >
        {item.linkLabel}
      </Button>
    </Box>
  ) : null;
}
function Body({ item, id, index }) {
  return (
    <Stack spacing={2}>
      <Typography color="text.secondary">
        {[item.role, item.dates].filter(Boolean).join(" · ")}
      </Typography>
      {item.thesis && (
        <Typography component="p" variant="subtitle1">
          {item.thesis}
        </Typography>
      )}
      <Typography>{item.summary}</Typography>
      {id === "projects" && <Demo index={index} interactive />}
      {id === "hub" && index === 0 && (
        <Box>
          <CV />
          <Typography variant="h6" mt={2}>
            Technical skills
          </Typography>
        </Box>
      )}
      {id === "hub" && index === 1 && <Contacts />}
      <Details items={item.details} />
      {item.tags && (
        <Stack {...row}>
          {item.tags.map((t) => (
            <Chip key={t} label={t} />
          ))}
        </Stack>
      )}
      <External item={item} />
    </Stack>
  );
}
function Classic({ open }) {
  const groups = [
    ["research", "Research experience", [5, 2, 1, 3, 0, 4]],
    ["education", "Education", [1, 0]],
    ["projects", "Selected projects", [1, 3, 2, 0]],
    ["teaching", "Teaching", [2, 4, 3]],
    ["awards", "Awards and training"],
    ["skills", "Technical skills"],
    ["history", "Leadership and experience", [0, 1]],
  ];
  const awards = sections.education.items[5];
  return (
    <div id="portfolio">
      <Header />
      <Container component="main">
        <Stack divider={<Divider />} spacing={5} py={5}>
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2}>
                <Typography variant="h3" component="h1">
                  {profile.name}
                </Typography>
                <Typography variant="h6" component="p" color="primary">
                  {profile.discipline}
                </Typography>
                <Typography>{profile.focus}</Typography>
                <Typography>{profile.introduction}</Typography>
                <Stack {...row}>
                  <CV />
                  <Button href="#contact">Get in touch</Button>
                </Stack>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Card variant="outlined">
                <CardActionArea onClick={() => open("research", 2)}>
                  <Plate />
                  <CardContent>
                    <Typography color="primary">
                      Read my MEng thesis overview{" "}
                      <ArrowForward fontSize="small" />
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          </Grid>
          {groups.map(([key, label, order]) => {
            const id = key === "teaching" ? "education" : key;
            return (
              <Stack component="section" spacing={2} id={key} key={key}>
                <Typography variant="h4" component="h2">
                  {label}
                </Typography>
                {!order ? (
                  <>
                    <Details
                      items={key === "skills" ? skills : awards.details}
                    />
                    {key === "awards" && <External item={awards} />}
                  </>
                ) : key === "projects" ? (
                  <Grid container spacing={3}>
                    {order.map((i) => {
                      const item = sections.projects.items[i];
                      return (
                        <Grid key={i} size={{ xs: 12, sm: 6 }}>
                          <Card variant="outlined" sx={{ height: "100%" }}>
                            <CardActionArea onClick={() => open(id, i)}>
                              <Demo index={i} />
                              <CardContent>
                                <Typography variant="h6" component="h3">
                                  {item.title}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {item.dates} · {item.role}
                                </Typography>
                                <Typography mt={1}>{item.summary}</Typography>
                              </CardContent>
                            </CardActionArea>
                            <External item={item} />
                          </Card>
                        </Grid>
                      );
                    })}
                  </Grid>
                ) : (
                  <List disablePadding>
                    {order.map((i) => {
                      const item = (
                        id === "history" ? historyItems : sections[id].items
                      )[i];
                      return (
                        <ListItemButton
                          divider
                          key={i}
                          onClick={() => open(id, i)}
                        >
                          <ListItemText
                            primary={item.title}
                            secondary={
                              <>
                                {item.dates} · {item.role}
                                <br />
                                {item.summary}
                              </>
                            }
                          />
                          <ChevronRight />
                        </ListItemButton>
                      );
                    })}
                  </List>
                )}
                {topics.includes(key) && (
                  <Box>
                    <Button href={"/" + key + "/"} endIcon={<ArrowForward />}>
                      All {key} details
                    </Button>
                  </Box>
                )}
              </Stack>
            );
          })}
          <Stack component="footer" id="contact" spacing={2}>
            <Typography variant="h4" component="h2">
              Get in touch
            </Typography>
            <Contacts />
            <Stack {...row}>
              <CV />
              <Button href="#welcome">Choose view</Button>
              <Button href="#portfolio">Back to top</Button>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
function Credentials({ order }) {
  return (
    <List disablePadding aria-label="Qualifications">
      {order.map((index, position) => {
        const item = sections.education.items[index];
        return (
          <ListItem
            disableGutters
            divider={position < order.length - 1}
            key={index}
          >
            <Stack spacing={0.5}>
              <Typography variant="h6" component="h2">
                {item.role}
              </Typography>
              <Typography>
                {item.title} · {item.dates.split("–").at(-1)}
              </Typography>
              <Typography color="text.secondary">
                {index === 1 ? (
                  <>
                    First-Class Honours ·{" "}
                    <Link href="/research/tractography/">
                      {sections.research.items[2].thesis}
                    </Link>
                  </>
                ) : (
                  "I presented my brain imaging research as a finalist at the Singapore Science and Engineering Fair."
                )}
              </Typography>
            </Stack>
          </ListItem>
        );
      })}
    </List>
  );
}
function ResearchSummary({ index }) {
  const { slug, question, result } = findings[index];
  const thesis = slug === "tractography";
  return (
    <Stack component="article" spacing={1}>
      <Typography variant="h6" component="h2">
        {question}
      </Typography>
      <Typography>{result}</Typography>
      <Link
        sx={{ alignSelf: "flex-start" }}
        href={
          thesis ? "/research/tractography/" : "/research/abstracts/#" + slug
        }
        aria-label={
          (thesis ? "Read thesis overview for " : "Read abstract for ") +
          sections.research.items[index].title
        }
      >
        {thesis ? "Read thesis overview" : "Read project abstract"}
      </Link>
    </Stack>
  );
}
function Topic({ path }) {
  const [, heading, , order] = pages.find((p) => p[0] === path);
  const id = path.split("/")[0],
    thesis = path === "research/tractography",
    abstracts = path === "research/abstracts";
  return (
    <>
      <Header section={id} />
      <Container maxWidth="md" component="main">
        <Stack spacing={4} divider={<Divider />} py={5}>
          <Stack spacing={2}>
            <Breadcrumbs>
              <Link href="/#portfolio">{profile.name}</Link>
              {(thesis || abstracts) && <Link href="/research/">Research</Link>}
            </Breadcrumbs>
            <Typography variant="h3" component="h1">
              {heading}
            </Typography>
          </Stack>
          {path === "education" ? (
            <Credentials order={order} />
          ) : (
            order.map((index) => {
              if (path === "research")
                return <ResearchSummary key={index} index={index} />;
              const item = sections[id].items[index];
              return (
                <Stack
                  key={index}
                  component="article"
                  id={abstracts ? findings[index].slug : undefined}
                  spacing={2}
                >
                  {thesis ? (
                    <Plate />
                  ) : (
                    <Typography variant="h4" component="h2">
                      {item.title}
                    </Typography>
                  )}
                  <Body {...{ item, index, id }} />
                </Stack>
              );
            })
          )}
          <Stack {...row}>
            <Button href="/#portfolio">Classic portfolio</Button>
            <CV />
            <Button href="/#contact">Contact</Button>
          </Stack>
        </Stack>
      </Container>
    </>
  );
}
function Main() {
  const [path, setPath] = useState("welcome");
  const [entry, setEntry] = useState(null);
  const [visitedCampus, setVisitedCampus] = useState(false);
  const game = useRef(null);
  const wide = useMediaQuery(theme.breakpoints.up("md"));
  const playing = ["campus", ...topics.map((t) => "campus/" + t)].includes(
    path,
  );
  const classic = [
    "portfolio",
    "teaching",
    "contact",
    "history",
    "skills",
    "awards",
    ...topics,
  ].includes(path);
  useEffect(() => {
    const title = document.title;
    function route() {
      const hash = location.hash.slice(1);
      setEntry(null);
      if (hash.startsWith("campus")) setVisitedCampus(true);
      setPath(hash || "welcome");
      document.title = hash.startsWith("campus")
        ? "Interactive campus | Om Mahajan"
        : title;
    }
    window.addEventListener("hashchange", route);
    route();
    return () => window.removeEventListener("hashchange", route);
  }, []);
  useEffect(() => {
    if (classic) document.getElementById(path)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [path]);
  function open(id, index) {
    const item =
      id === "history"
        ? historyItems[index]
        : id === "hub"
          ? extras[index - 3]
          : sections[id].items[index];
    setEntry({ id, index: id === "hub" ? index - 3 : index, item });
  }
  function close() {
    setEntry(null);
    game.current?.resume();
  }
  return (
    <>
      {!playing && (classic ? <Classic open={open} /> : <Welcome />)}
      {visitedCampus && (
        <Campus
          path={playing ? path : null}
          game={game}
          open={open}
          extras={extras}
          reading={playing && !!entry}
        />
      )}
      {entry &&
        (playing ? (
          <Drawer
            open
            onClose={close}
            anchor={wide ? "right" : "bottom"}
            slotProps={{
              paper: {
                role: "dialog",
                "aria-labelledby": "station-title",
                sx: wide ? { width: "40vw" } : { height: "60dvh" },
              },
            }}
          >
            <Stack spacing={2} p={3}>
              <Stack
                direction="row"
                alignItems="flex-start"
                justifyContent="space-between"
              >
                <Typography variant="h5" component="h2" id="station-title">
                  {entry.item.title}
                </Typography>
                <IconButton aria-label="Close" onClick={close}>
                  <Close />
                </IconButton>
              </Stack>
              <Body {...entry} />
              <Button variant="contained" onClick={close}>
                Back to {sections[entry.id]?.location || "campus"}
              </Button>
            </Stack>
          </Drawer>
        ) : (
          <Dialog open onClose={close} fullWidth aria-labelledby="item-title">
            <DialogTitle id="item-title">{entry.item.title}</DialogTitle>
            <DialogContent dividers>
              <Body {...entry} />
            </DialogContent>
            <DialogActions>
              <Button onClick={close}>Back to portfolio</Button>
            </DialogActions>
          </Dialog>
        ))}
    </>
  );
}
export default function App({ page }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {page ? <Topic path={page} /> : <Main />}
    </ThemeProvider>
  );
}
