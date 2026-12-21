"""ZAL — Trening boti: /start salomlashuvi va kun ora "Bugun zal kuni" eslatmasi.
Ishga tushirish:  python zal_bot.py   (BOT_TOKEN .env faylidan yoki muhit o'zgaruvchisidan olinadi)
"""
import json, os, time, urllib.request, urllib.parse
from datetime import datetime, timedelta, timezone, date

HERE = os.path.dirname(os.path.abspath(__file__))
TZ = timezone(timedelta(hours=5))            # Toshkent
APP_URL = 'https://go0g13.github.io/zal/'
REMIND_HOUR = int(os.environ.get('REMIND_HOUR', '9'))
STATE = os.path.join(HERE, 'zal_state.json')

def token():
    if os.environ.get('BOT_TOKEN'): return os.environ['BOT_TOKEN'].strip()
    for p in (os.path.join(HERE, '.env'), os.path.join(HERE, '..', '.env'), os.path.join(HERE, '..', '..', '.env')):
        if os.path.exists(p):
            for l in open(p, encoding='utf8'):
                if l.startswith('BOT_TOKEN='): return l.split('=', 1)[1].strip()
    raise SystemExit('BOT_TOKEN topilmadi')

TOKEN = token()
def api(m, **p):
    data = json.dumps(p).encode()
    req = urllib.request.Request(f'https://api.telegram.org/bot{TOKEN}/{m}', data, {'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=70) as r: return json.load(r)

def load():
    try: return json.load(open(STATE, encoding='utf8'))
    except Exception: return {'chats': {}, 'start': '2026-12-22', 'sent': ''}
def save(s): json.dump(s, open(STATE, 'w', encoding='utf8'), ensure_ascii=False, indent=1)

def today(): return datetime.now(TZ).date()
def gym_day(s, d): return (d - date.fromisoformat(s['start'])).days % 2 == 0
def next_gym(s, d):
    while not gym_day(s, d): d += timedelta(days=1)
    return d

KB = {'inline_keyboard': [[{'text': '💪 Treningni ochish', 'web_app': {'url': APP_URL}}]]}
OYLAR = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
def kun(d): return f'{d.day}-{OYLAR[d.month - 1]}'

def status(s):
    t = today()
    if gym_day(s, t): return '🔥 Bugun — zal kuni! Mashg‘ulotni boshlang.'
    return f'😌 Bugun dam olish kuni. Keyingi zal kuni: ertaga, {kun(t + timedelta(days=1))}.'

def send(chat, text): api('sendMessage', chat_id=chat, text=text, reply_markup=KB)

def on_msg(s, m):
    chat, txt = str(m['chat']['id']), (m.get('text') or '').strip()
    name = m.get('from', {}).get('first_name', '')
    if txt.startswith('/start'):
        s['chats'][chat] = name; save(s)
        send(chat, f'Assalomu alaykum, {name}! 👋\n\nZAL — sizning trening kundaligingiz: mashqlar, kg va takrorlar, kalendar.\n'
                   f'Har zal kunida soat {REMIND_HOUR}:00 da eslatib turaman (kun ora).\n\n{status(s)}\n\n'
                   '/bugun — bugun zal kunimi\n/surish — bugun chiqolmasam, zal kunini ertaga surish')
    elif txt.startswith('/bugun'):
        send(chat, status(s))
    elif txt.startswith('/surish'):
        s['start'] = (today() + timedelta(days=1)).isoformat(); s['sent'] = today().isoformat(); save(s)
        send(chat, f'Mayli, zal kunini ertaga — {kun(today() + timedelta(days=1))}ga surdim. Keyin yana kun ora davom etadi.')

def remind(s):
    now = datetime.now(TZ); t = now.date()
    if now.hour >= REMIND_HOUR and s.get('sent') != t.isoformat() and gym_day(s, t):
        for chat in list(s['chats']):
            try: send(chat, '🔥 Bugun zal kuni! Bugun zalga chiqishingiz kerak 💪\nMashqlar va kg ilovada tayyor.')
            except Exception as e: print('eslatma xato', chat, e)
        s['sent'] = t.isoformat(); save(s)

def main():
    s = load(); off = 0
    try:
        api('setMyCommands', commands=[{'command': 'start', 'description': 'Boshlash'}, {'command': 'bugun', 'description': 'Bugun zal kunimi?'}, {'command': 'surish', 'description': 'Zal kunini ertaga surish'}])
        api('setChatMenuButton', menu_button={'type': 'web_app', 'text': 'Trening', 'web_app': {'url': APP_URL}})
    except Exception as e: print('sozlash xato', e)
    print('ZAL bot ishlayapti')
    while True:
        try:
            r = api('getUpdates', offset=off, timeout=50, allowed_updates=['message'])
            for u in r.get('result', []):
                off = u['update_id'] + 1
                if 'message' in u: on_msg(s, u['message'])
            remind(s)
        except Exception as e:
            print('xato', e); time.sleep(5)

if __name__ == '__main__': main()
