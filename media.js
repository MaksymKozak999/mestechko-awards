// Медиа победителей: 'имя в голосовании': ['путь', 'подпись']
const MEDIA = {
  mestechko_queen: {'Богдан':['img/bogdan.jpg'],'Катя':['img/katya.jpg'],'Саня':['img/sanya.jpg'],'Тарас':['img/taras.jfif']},
  best_moment: {'Адель':['vid/ладно_я.mp4'],'Тарас 1':['vid/taras_dinasty.mp4'],'Максим':['vid/санстрайк.mp4'],'Ансар':['vid/Ансара застрелили.mp4'],'Тарас 2':['vid/taraspudge.mp4']},
  gif_of_year: {'Кандидат 1':['vid/bear.gif','Единственый медведь который победил Богенбая'],'Кандидат 2':['vid/cat.gif','Кот'],'Кандидат 3':['img/ansar.png','💀'],'Кандидат 4':['img/zatyag.png','Просто хорошая гифка']},
  match_of_year: {'Тарас 1':['img/тарасбм.jfif','Тарас руинит на бистмастере'],'Максим 1':['img/maks_lion.jpg','Максим руинит на лионе'],'Максим 2':['img/maks_lion2.jpg','Максим руинит на лионе(опять)'],'Тарас 2':['img/тарасцм.png','Тарас зашел в пати']},
  game_of_year: {'Dota 2':['img/DOTA2.png'],'CS2':['img/CS2.png'],'PEAK':['img/PEAK.png'],'PUBG':['img/PUBG.png']},
  dima_of_year: {'Дима 1':['img/dimavix.webp'],'Дмитрий':['img/dmitriy.webp'],'Дима 2':['img/sandro.webp'],'Тарас':['img/asd.jpg']},
  pidor_of_year: {'Тарас':['img/taras.jfif'],'Богенбай':['img/bog.png'],'Максим':['img/maks.jpg'],'Адель':['img/жекажирный.png']},
  event_of_year: {'Саня уплыл':['img/саняуплыл.jfif'],'Турнир по CS2':['img/cs2_tournament.png'],'Турнир по DEADLOCK':['img/дедлок_турнир.png'],'Турнир по DOTA 2':['img/dota2_tournament.png']},
  track_of_year: {'Максим':['vid/track1.mp4'],'Тарас':['vid/taras.mp4'],'Саня':['vid/sanya.mp4'],'Данила':['vid/danila.mp4']},
  rookie_of_year: {'Адель':['img/адельсяблоками.png'],'Катя':['img/katya.jpg'],'Богдан':['img/bogdan.jpg'],'Максим':['img/maks.jpg']},
  highlight_of_year: {'Тарас 1':['vid/taras_kirasy_prodal.mp4'],'Никита':['vid/ansar_sand.mp4'],'Тарас 2':['vid/tarasnalione.mp4'],'Тарас 3':['vid/поравключатся.mp4']},
  driver_of_year: {'Адель 1':['vid/adel_k.mp4'],'Адель 2':['vid/adel_u.mp4'],'Максим':['vid/maks_a.mp4'],'Адель 3':['vid/лехувысадили.mp4']},
  phrase_of_year: {'Тарас 1':['vid/майонез.mp4','Я в майонезе'],'Ансар':['vid/ansar_single_draft.mp4','ДАВАААЙ'],'Адель':['vid/детишки.mp4','Детишки папа хочет'],'Тарас 2':['vid/hohl200.mp4','Хохлы 200']},
  highlight_of_last_year: {'Леха':['vid/lehaabadon.mp4'],'Данила':['vid/adelidanila.mp4'],'Тарас':['vid/tarasnaunderlorde.mp4']}
};

const style = document.createElement('style');
style.textContent = `
  .winner-showcase {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    margin-top: 12px;
    width: 100%;
  }
  .winner-card {
    position: relative;
    width: min(680px, 100%);
    background: linear-gradient(160deg, #232028, #141418);
    border: 2px solid var(--gold, #F5C542);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(0, 0, 0, .55), 0 0 36px rgba(245, 197, 66, .2);
    animation: winnerPop .55s cubic-bezier(.22, 1, .36, 1) both;
  }
  @keyframes winnerPop {
    from { opacity: 0; transform: translateY(20px) scale(.94); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .winner-badge {
    position: absolute;
    top: 14px;
    left: 14px;
    z-index: 2;
    padding: 6px 14px;
    border-radius: 99px;
    background: var(--gold, #F5C542);
    color: #1d1b3a;
    font: 700 .78rem/1 Inter, system-ui, sans-serif;
    letter-spacing: .04em;
    text-transform: uppercase;
    box-shadow: 0 4px 14px rgba(0, 0, 0, .4);
  }
  .winner-media-wrap {
    position: relative;
    width: 100%;
    background: radial-gradient(circle at center, rgba(245, 197, 66, .12), #0d0d10 75%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .winner-media-wrap img,
  .winner-media-wrap video {
    display: block;
    width: 100%;
    max-height: 60vh;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 8px 28px rgba(0, 0, 0, .45);
  }
  .winner-caption {
    padding: 16px 22px 20px;
    border-top: 1px solid rgba(245, 197, 66, .22);
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .winner-caption .w-name {
    font: 800 1.25rem/1.25 Unbounded, system-ui, sans-serif;
    color: var(--gold, #F5C542);
  }
  .winner-caption .w-note {
    font-size: .95rem;
    color: var(--muted, #9898a6);
  }
`;
document.head.append(style);

const winnerBox = document.createElement('div');
winnerBox.className = 'winner-showcase';
document.getElementById('rows').after(winnerBox);

const baseRenderSlide = renderSlide;
renderSlide = function () {
  baseRenderSlide();
  winnerBox.replaceChildren();
  const nom = results[idx];
  if (!nom || !revealed.has(nom.id)) return;

  const maxVotes = nom.entries[0]?.votes;
  const winners = nom.entries.filter(e => e.votes === maxVotes);

  winners.forEach(e => {
    const item = MEDIA[nom.id]?.[e.name];
    if (!item) return;
    const [src, text] = item;

    const card = document.createElement('figure');
    card.className = 'winner-card';

    const badge = document.createElement('div');
    badge.className = 'winner-badge';
    badge.textContent = winners.length > 1 ? '👑 Ничья' : '👑 Победитель';

    const wrap = document.createElement('div');
    wrap.className = 'winner-media-wrap';

    const isVideo = src.toLowerCase().endsWith('.mp4');
    const media = document.createElement(isVideo ? 'video' : 'img');
    media.src = src;
    if (isVideo) {
      media.controls = true;
      media.playsInline = true;
      media.autoplay = true;
    } else {
      media.alt = e.name;
    }
    wrap.append(media);

    const caption = document.createElement('figcaption');
    caption.className = 'winner-caption';

    const wName = document.createElement('div');
    wName.className = 'w-name';
    wName.textContent = e.name;
    caption.append(wName);

    if (text) {
      const wNote = document.createElement('div');
      wNote.className = 'w-note';
      wNote.textContent = text;
      caption.append(wNote);
    }

    card.append(badge, wrap, caption);
    winnerBox.append(card);
  });
};

