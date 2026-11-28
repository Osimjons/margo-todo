import { Button, Stack, Dialog, DialogTitle, Typography } from "@mui/material";
import JSConfetti from "js-confetti";
import { useEffect, useState } from "react";

const getTodayString = () => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  return `${day}.${month}`;
};

export const HappyNewYear = () => {
  const [open, setOpen] = useState(() => getTodayString() === "01.01");

  const handleBirthdayThanks = () => {
    const confetti = new JSConfetti();
    confetti.addConfetti({
      emojis: ["🎉", "🥳", "✨"],
      emojiSize: 30,
      confettiNumber: 180,
    });
    setOpen(false);
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const scheduleNextCheck = () => {
      const now = new Date();
      const nextMidnight = new Date(now);
      nextMidnight.setHours(24, 0, 0, 100);

      timer = setTimeout(() => {
        setOpen(getTodayString() === "01.01");
        scheduleNextCheck();
      }, nextMidnight.getTime() - now.getTime());
    };

    scheduleNextCheck();
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: "var(--border)",
          color: "var(--text-h)",
          borderRadius: 3,
          p: 5,
          zIndex: 99999999,
        },
      }}
    >
      <DialogTitle
        id="alert-dialog-title"
        textAlign="center"
        sx={{ whiteSpace: "pre-wrap" }}
      >
        <Typography mb={1}>Поздравляю тебя с новым Годом! 🥳</Typography>
        <Typography>
          Увы, скорее всего сегодня наша последняя встреча{" "}
          <Typography component="span" fontStyle="italic" fontSize="14px">
            (сейчас, 28.11.2026)
          </Typography>{" "}
          судя по последним нашим сообщениям, ты остыла ко мне и сегодня
          предстоит нам серьезный разговор, как бы то ни было, у меня к тебе
          самые теплые чувства, особенно после того, как ты заплакала в машине
          около чайханы, (по приезде в МСК из Турции) думая,что я остыл к тебе,
          но я действительно не хотел мешать твоему отдыху. Надеюсь у тебя все
          хорошо! {"\n"}
          <strong>С настоящей любовью.</strong> Твой{" "}
          <Typography component="span" fontStyle="italic" fontSize="14px">
            уже бывший
          </Typography>{" "}
          программист
        </Typography>
        <Typography fontStyle="italic" mt={2} fontSize="12px">
          P.S Уже скучаю по тебе{" "}
        </Typography>
        <Typography fontSize="14px" fontStyle="italic" mt={2}>
          Удивлен,что ты до сих пор пользуешься этим приложением, но я рад, что
          оно тебе помогает. Я надеюсь, что ты продолжишь использовать его и в
          будущем, и что оно будет приносить тебе пользу и удачу.
        </Typography>
      </DialogTitle>
      <Stack
        alignItems="center"
        justifyContent="center"
        direction="row"
        gap={2}
      >
        <Button
          variant="contained"
          sx={{ bgcolor: "var(--accent)" }}
          onClick={handleBirthdayThanks}
        >
          Спасибо ☺️
        </Button>
      </Stack>
    </Dialog>
  );
};
