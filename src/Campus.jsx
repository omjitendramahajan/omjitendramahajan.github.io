import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import {
  AppBar,
  Toolbar,
  Box,
  Stack,
  Typography,
  Button,
  IconButton,
  Chip,
  Slider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  LinearProgress,
  Alert,
  Link,
} from "@mui/material";
import {
  ArrowBack,
  Check,
  HelpOutline,
  RotateLeft,
  RotateRight,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  KeyboardArrowUp,
  KeyboardArrowDown,
  Download,
} from "@mui/icons-material";
import { sections, profile } from "../content.js";
const walks = [
  ["a", "left", KeyboardArrowLeft],
  ["w", "up", KeyboardArrowUp],
  ["s", "down", KeyboardArrowDown],
  ["d", "right", KeyboardArrowRight],
];
export default function Campus({ path, game, open, extras, reading }) {
  const [help, setHelp] = useState(false);
  const [tilt, setTilt] = useState(50);
  const [hint, setHint] = useState("");
  const [markers, setMarkers] = useState([]);
  const [progress, setProgress] = useState({ count: 0, total: 16 });
  const [status, setStatus] = useState("loading");
  const id = path?.split("/")[1] || "hub";
  useEffect(() => {
    setHelp(false);
    if (!path) return;
    let cancelled = false;
    import("../game.js")
      .then(({ createGame }) => {
        if (cancelled) return;
        game.current ??= createGame({
          sections,
          extras,
          openItem: open,
          onTilt: setTilt,
          onProgress: setProgress,
          onHint: setHint,
          // Three.js measures each chip to position it beside the projected building.
          onMarkers: (items) => flushSync(() => setMarkers(items)),
        });
        game.current.show(id);
        setStatus("ready");
        document.querySelector("#scene").focus({ preventScroll: true });
      })
      .catch((error) => {
        console.error(error);
        setStatus("error");
      });
    return () => {
      cancelled = true;
      game.current?.pause();
    };
  }, [path]);
  return (
    <Box
      component="main"
      id="play"
      sx={{
        display: path ? "flex" : "none",
        flexDirection: "column",
        height: reading ? { xs: "40dvh", md: "100dvh" } : "100dvh",
        width: reading ? { xs: "100%", md: "60%" } : "100%",
        overflow: "hidden",
      }}
    >
      <AppBar
        position="static"
        color="default"
        sx={{ display: reading ? "none" : "block" }}
      >
        <Toolbar sx={{ gap: { xs: 0, sm: 1 }, px: 1 }}>
          <IconButton
            href={id === "hub" ? "#welcome" : "#campus"}
            aria-label={id === "hub" ? "Home" : "Campus"}
          >
            <ArrowBack />
          </IconButton>
          <Typography component="h1" variant="h6" flexGrow={1} noWrap>
            {sections[id]?.location || "Main campus"}
          </Typography>
          <Chip
            size="small"
            aria-live="polite"
            label={progress.count + " / " + progress.total}
            aria-label={
              progress.count + " of " + progress.total + " stations discovered"
            }
          />
          <IconButton
            href={"/" + profile.cv}
            download
            aria-label="Download CV"
            sx={{ display: { xs: "none", sm: "inline-flex" } }}
          >
            <Download />
          </IconButton>
          <IconButton onClick={() => setHelp(true)} aria-label="How to play">
            <HelpOutline />
          </IconButton>
          <Button href="#portfolio" size="small">
            Portfolio
          </Button>
        </Toolbar>
      </AppBar>
      {status === "loading" && (
        <LinearProgress aria-label="Opening the campus" />
      )}
      {status === "error" && (
        <Alert severity="error">
          Couldn’t load the campus. Enable WebGL or{" "}
          <Link href="#portfolio">browse the portfolio</Link>.
        </Alert>
      )}
      <Box
        sx={{
          display: "flex",
          position: "relative",
          flexDirection: "column",
          "@media (max-height:500px) and (min-width:600px) and (max-width:899px)":
            { flexDirection: "row" },
          minHeight: 0,
          flex: 1,
        }}
      >
        <Box
          id="scene"
          tabIndex={0}
          aria-label="Campus. Walk with WASD or the arrow keys. Drag to rotate and tilt."
          sx={{
            flex: 1,
            minHeight: 0,
            position: "relative",
            touchAction: "none",
            userSelect: "none",
            cursor: "grab",
            bgcolor: "grey.100",
          }}
        />
        <Box
          id="markers"
          sx={{
            display: { xs: "grid", md: "block" },
            gridTemplateColumns: {
              xs: "repeat(2,minmax(0,1fr))",
              sm: "repeat(3,minmax(0,1fr))",
            },
            gap: 0.5,
            p: { xs: 1, md: 0 },
            position: { xs: "static", md: "absolute" },
            inset: 0,
            pointerEvents: "none",
            visibility: reading ? "hidden" : "visible",
            "@media (max-height:500px) and (min-width:600px) and (max-width:899px)":
              {
                gridTemplateColumns: "1fr",
                width: 180,
                overflowY: "auto",
                pointerEvents: "auto",
              },
            ...(reading && { display: "none" }),
          }}
        >
          {markers.map(({ room, title, chosen, done, choose }) => (
            <Chip
              key={title}
              ref={(el) => {
                room.button = el;
              }}
              component="button"
              clickable
              onClick={choose}
              color={chosen ? "primary" : done ? "success" : "default"}
              icon={done ? <Check /> : undefined}
              label={title}
              sx={{
                position: { xs: "static", md: "absolute" },
                left: 0,
                top: 0,
                pointerEvents: "auto",
                ...(!chosen &&
                  !done && { bgcolor: "background.paper", boxShadow: 1 }),
              }}
            />
          ))}
        </Box>
      </Box>
      <Paper
        square
        elevation={3}
        sx={{ display: reading ? "none" : "block", p: 1 }}
      >
        <Stack
          alignItems="center"
          spacing={1}
          sx={{
            "@media(max-height:500px)": {
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-evenly",
            },
          }}
        >
          <Typography
            role="status"
            sx={{ width: "100%" }}
            textAlign="center"
            variant="body2"
          >
            {hint}
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton color="primary" id="ccw" aria-label="Rotate left">
              <RotateLeft />
            </IconButton>
            <Typography
              variant="body2"
              sx={{ display: { xs: "none", md: "block" } }}
            >
              WASD to walk · Drag to orbit
            </Typography>
            <Typography variant="body2">Tilt</Typography>
            <Slider
              aria-label="Camera tilt"
              min={38}
              max={75}
              value={tilt}
              getAriaValueText={(v) => v + " degrees"}
              onChange={(_, v) => game.current?.setTilt(v)}
              sx={{ width: 120 }}
            />
            <IconButton color="primary" id="cw" aria-label="Rotate right">
              <RotateRight />
            </IconButton>
          </Stack>
          <Stack
            direction="row"
            spacing={1}
            sx={{
              display: { xs: "flex", md: "none" },
              "@media (pointer:coarse)": { display: "flex" },
            }}
          >
            {walks.map(([key, name, Icon]) => (
              <IconButton
                key={key}
                data-walk={key}
                aria-label={"Walk " + name}
                sx={{ touchAction: "none" }}
              >
                <Icon />
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Paper>
      <Dialog
        open={help}
        onClose={() => setHelp(false)}
        aria-labelledby="guide-title"
      >
        <DialogTitle id="guide-title">Finding your way</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <Typography>
              Walk with WASD or the arrow keys. Tap a destination to walk there.
            </Typography>
            <Typography>
              Drag sideways, swipe on a trackpad or press Q and E to turn the
              world a quarter turn. Rotate until the gold edges turn green and
              the paths connect.
            </Typography>
            <Typography>
              Drag vertically, scroll or use the tilt slider for a higher view.
              Page Up and Page Down change the tilt. Home resets it.
            </Typography>
            <Typography>
              Check marks show places visited in this browser. The counter
              tracks the 16 stations inside the buildings.
            </Typography>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setHelp(false)}>Back to exploring</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
