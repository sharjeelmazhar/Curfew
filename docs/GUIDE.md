# Curfew guide

Everything the app can do, and what to do if something goes wrong. To install Curfew, see the [README](../README.md).

## Using the app

- **Home screen:** one card per laptop. A glowing green power light means it is on; a dim one means off or out of reach. The line below says who is using it. For a laptop that is off it says when the phone last saw it. If a countdown is running you see it here.
- **Tap a laptop:** one card per child, with how much time is left today and the buttons used most: **+30 min**, **Log in** (when they are not logged in) or **Log out** (when they are), **Unlock** (when their screen is locked), **Internet off** and **Shut down**. **Press and hold +30 min** to choose how much time (5 minutes to 1 hour). **Press and hold Log in** (or Unlock) to choose for how long: the time starts when they are in, they are warned before it ends, and then they are logged out; **Stay on** on their card takes that back. The camera button takes a screenshot of their screen now and shows it; Back returns to the laptop. Tap the card itself for everything else. Administrators are listed below the children, each with **Log in**, **Unlock** or **Log out**. Under them: **The whole computer** with Restart, Shut down and the timer.
- **Tap an account:** five tabs, each with everything about one thing. **Time**: screen time, the daily limit (with **Back to the limit** to undo extra time given by mistake), bedtime and open hours. **Apps**: what is open, every app installed with its use, the blocked apps and the app switches. **Web**: the browsers' history, the filters, the blocked websites and that account's internet. **Safety**: the protection presets, screenshots, the alerts and who may log in. **Controls**: Lock screen, Log out, Restart, Shut down and the timer (an administrator has no Safety tab).
- **The pencil** at the top of a laptop or an account gives it a name of your own ("Emma's computer", "Gaming"). The name exists only in the app; nothing changes on the laptop.

The timer either shuts the computer down or, with **Log out**, logs the children out and leaves the computer on (on a child's page it logs out only that child). It is silent unless you turn on **Warn them first**, which shows a notice on the laptop when the timer starts and again one minute before the end.

### Logging someone in from the phone

Open the account in the app and tap **Log in without the password**; the phone asks for your fingerprint. On Windows, and on Ubuntu, Fedora and Arch with GNOME 45 or newer, the computer then opens that account by itself, even if someone else's name was chosen or another child's desktop is showing: nobody needs to touch the computer, and a screen that went dark comes on again. On other Linux desktops they click their name at the login screen and are let in (if it is already asking for the password, they press Enter). The approval works once and only for two minutes. If the account is already logged in and locked, its screen simply unlocks.

Nothing is stored on the phone and no password travels over the network.

**The keyring.** Ubuntu keeps an account's saved passwords (browsers and the like) in a keyring that is locked with the login password. So that a login from the phone does not end in a question about the keyring, the laptop remembers each account's login password the next time it is typed at the login screen, in a file only the administrator can read (`/var/lib/curfew/passwords.json`), and uses it to unlock the keyring after a login from the phone. This means:

- log in to each account **once by typing its password** after installing Curfew; from then on the phone can do it without any question
- if you change an account's password, type the new one once at the login screen
- the file is deleted when Curfew is removed

This needs the standard Ubuntu (GNOME) login screen.

### Websites they have visited

On an account's page, under **Websites**, you see each browser the person has used — Firefox, Google Chrome, Chromium. Tap one to see the pages it has open right now and every page it has visited in the last 7 days, newest first. Tap any page to open it in your phone's own browser and see what it was. Searches show the words they typed ("Searched 'how to beat the ender dragon'"), and the search box at the top lets you look for a word across everything — type "netflix" or "minecraft" and only the matching pages stay.

This reads the browser's own history on the laptop, so it works even when the person is not logged in at that moment, as long as the laptop is on and at home. Clearing the browser history clears it here too.

What it cannot show: **private or incognito windows**. Browsers write nothing to disk for those, so there is nothing to read; switch them off with **Block private windows** (below). Curfew keeps its own copy of a child's history for 7 days, so clearing the history in the browser does not hide it from the phone. Open tabs are read exactly for Firefox and for the Chrome family (Chrome, Chromium, Brave, Edge, Vivaldi, Opera): a new tab or search shows on your phone within a few seconds while you are at home. Zen, LibreWolf, Floorp and Waterfox are read like Firefox. The Tor Browser is not read.

The list travels over the home Wi-Fi signed but **not encrypted**, the same as everything else Curfew sends, so treat it as private to the home network.

**Logos.** Common apps and websites show their own logo. For other websites the logo comes from the child's own browser, which already saved it: nothing outside your home is asked, so no other company learns which sites were opened. A site with no saved logo shows its first letter.

### Screen time

On a computer's page, **Screen time** shows the children's accounts (an administrator's time is only on that account's own page). At the top, **This week** compares the children; tap one to see their week as a bar chart, their average a day, their daily limit as a red line, and each login with its date and time ("2 Oct 2026, 8:55 PM") and when it logged out. Tap a bar to see that day. Logging out and back in adds to the same day's total; the day starts again at midnight, and 7 days are kept.

On a child's page, **Apps** lists every app on that account with its time today and this week, most used first. Press and hold an app to block it, or to allow it again. Each program is listed once, however its file or launcher is called.

**Block a whole group** closes every program Curfew knows of one kind: **Games** (launchers and phone emulators too), **Chat apps**, **Cheats and cracks** (cheat tools, cheat clients, cracks, torrents, and a cheat found in Minecraft's mods folder), **Mod tools**, **VPNs and Tor**, and **Video and music** apps. Turn one program of a blocked group off again and only that one stays open; the page lists what is still allowed. A program Curfew does not know is not in any group: press and hold it to block it.

Below, one switch each blocks **Minecraft** (from any launcher, TLauncher too), **Discord**, **Roblox**, **Steam** and **Android emulators** (BlueStacks, LDPlayer, Nox, MEmu, GameLoop, MuMu and others). Sites you block stay blocked inside an emulator you allow. Virtual machines (VirtualBox, VMware, WSL and the like) are in **VPNs and Tor**, because what runs inside them passes every rule.

Time counts while the account is on the screen and unlocked. A locked screen does not count, and neither does an account that was left logged in while someone else used the laptop after "Switch user". The laptop only counts while Curfew is installed, so the first day starts from the moment you install this version.

The phone keeps a copy of the last screen time it saw. When a laptop is shut down or away from home, its page still has **Screen time**, showing that copy and when it was saved ("Last seen 8:55 PM"). See also "When a computer is off" below. As soon as the laptop is back, the numbers are up to date again: the laptop keeps counting even when it has no internet, and the phone picks it all up next time.

### Only you can turn it off

On a computer's page, turn on **Only you can turn it off**. Children can then no longer shut it down, restart it or put it to sleep: not from their account, not from the login screen, and a press of the power button does nothing. Administrators, your phone, and the limits and timers you set still can. It is off until you turn it on.

### Notifications

The phone tells you, within a few seconds, when:

- someone logs in on a laptop ("James logged in · On family-pc at 8:55 PM"), admin accounts included. A login you allowed from the phone with **Log in without the password** is not announced
- someone tries to cut the laptop off the network: airplane mode, turning the Wi-Fi off, disconnecting, a new Wi-Fi password, another network ("James tried to turn off the Wi-Fi · It was not allowed")
- a child shuts down or restarts a computer, or somebody does at the login screen ("James shut down the computer"). Not when you do it from the phone, when a limit does it, or when an administrator does, at the computer or from another one (with `sudo` on Linux; in a few cases Curfew cannot tell who it was, and then it tells you).
- a computer went off without shutting down: the power button held down, the plug pulled, a power cut or a freeze ("Went off without shutting down · James was using it when it went off suddenly"). You are told when it is back on, with the time it went off ("Went off yesterday at 6:07 PM")
- an account's daily screen time runs out (see **Daily limit** below), if you chose to be told

This works with the app closed too: Curfew stays in touch with the laptops and the laptop tells the phone the moment something happens, the way a chat app gets its messages. Android then shows a quiet notice, **Watching 1 computer**, which you can hide by holding it. The first time, tap **Allow notifications** and **Allow** (to run in the background) on the home screen. On Xiaomi, Redmi and POCO phones also turn on **Autostart** for Curfew: the button is under the bell, **If notifications come late**.

The **bell** at the top of the home screen keeps every notification of the last 30 days, also the ones you swiped away or missed, with a number for the new ones. Tap one to go to that account. A bad-word alert has **See the picture**, which opens the screenshot taken at that moment; the alerts that need a look come first. **Clear all** empties the list. Below the list you choose what you want to be told about.

If your phone was away from home, or the laptop had no Wi-Fi, you are told when both are home again; the notification shows when it happened, not when you were told. When a laptop shuts down, restarts or goes to sleep, the app shows that at once ("Shut down", "Asleep"), also if it was closed when it happened. It says "Off" when a restarted laptop has not come back after 5 minutes, and "Not answering" only when the laptop left no word.

### Screenshots

On a child's page, **Screenshots** takes a picture of their screen when you ask, or by itself every 15 seconds, or every 1, 5 or 15 minutes. You can have it take them only while Discord or Minecraft is open. It works only for children's accounts, never for an administrator's.

To keep one, open it and tap the **save** arrow at the top: it goes into your phone's gallery, in **Pictures › Curfew**.

Your child is not told and sees nothing when one is taken. These are only pictures Curfew takes; Curfew never reads screenshots your child takes.

The newest are at the top. Tap one to open it, then swipe from right to left for older ones and back for newer ones, as in your phone's gallery; pinch or double-tap to zoom.

Screenshots stay on the computer for 7 days. Your phone keeps a copy too, encrypted and never in your photos, so you can still look at them while the computer is off. **How much to keep** in the app's Settings chooses the size on the phone (Off, 100 MB, 300 MB or 1 GB); the oldest are removed first.

### Notices on the child's screen

**Show notices on the screen** on a child's page is off unless you turn it on. When it is on, your child sees a notice when a blocked app is closed, when Wi-Fi is turned back on, and for similar things Curfew does by itself. Warnings before a shut-down, or before the internet or screen time ends, have their own **Warn them first** choice.

### Daily limit

On an account's page, **No daily limit** opens the limit: how long that account may be used each day (30 minutes to 12 hours), and what happens when the time is up: **Shut down the computer**, or **Log them out**. Time counts the same way as screen time: on the screen and unlocked. With **Warn them first** they get a notice 5 minutes and 1 minute before; when the time is up they get a notice and one more minute to save their work. If someone else is on the screen by then (after "Switch user"), only their account is logged out instead of shutting down. **Tell me when the time is up** sends you a notification.

**Count together with** joins the same child's accounts, on one laptop or several ("Priya Class" and "Priya Gaming"): the time on all of them adds up to one limit, and whichever one they are on when it runs out is the one that ends.

The limit lives on the laptop, so it works with your phone away. Only for a limit counted together does the laptop need the phone at home now and then, to hear how long the other accounts were used. Logging in again the same day ends again after a minute (and you are told). The account's page shows how much is left, and **More time today** adds 15 minutes, 30 minutes or an hour, for today only. Admin accounts cannot have a limit.

### Bedtime

On an account's page, **Bedtime** sets the hours each night that account may not use the computer. At bedtime it logs the account out or shuts the computer down, and again if they log back in. It works with your phone away. **Let them stay tonight** gives one exception.

### Blocked apps

On an account's page, **Blocked apps** lists apps that child may not open, such as Minecraft or a game launcher. Choose from the apps seen on that account or common ones, or type a name. If they open one, it closes within a few seconds and you get a notification (at most once a minute per app). An app the computer starts by itself at login is closed too, but you are not told, because nobody opened it. They see why only if **Show notices on the screen** is on for that account. This works with your phone away and after a restart. Admin accounts cannot be limited, and the same app stays usable on your own account.

It goes by the program's name. **If someone renames a program or copies it under another name, it gets past this.** It never closes Windows, the desktop or Curfew, and it closes a browser only if you choose that browser; to keep one site away use blocked websites. The app ends suddenly, so anything not saved in it is lost. Checking every 3 seconds uses too little of the computer to notice.

### Filters

On a child's **Rules** tab:

- **Adult filter**: adult websites do not open, and Google, YouTube and Bing show only safe results. Film-copying sites like NetMirror are closed with it, in the browser and in their apps. It works in Firefox and the Chrome family. New children get it on by themselves.
- **Block AI sites**: ChatGPT, Gemini, Claude, DeepSeek, Copilot, Perplexity, homework-answer sites and about 1,000 more. Choose **All the time** or **School hours** (Monday to Friday, 8 am to 3 pm). To block another site, add it under blocked websites.
- **Bad searches**: you get a notification when a child searches for something bad, also when it is spelled in a tricky way ("p0rn", "p o r n", "f*ck", "fu.ck", "fuuuck", fancy or upside-down letters) or backwards ("kcuf"), and a screenshot is taken at that moment if screenshots are on for them. Searches on Google, Bing, DuckDuckGo, YouTube, TikTok, Reddit, X, Yahoo, Yandex, Baidu, Pinterest, Facebook and Wikipedia count, and so does opening a page whose title or site name is bad (an adult site with an innocent title too). Bad words in Urdu and Hindi count, in Roman letters and in their own script. This is always on.
- **Catch bad words as they type**: you can also be told the moment a child *types* a bad word, in any app (Zoom, Teams, a browser, a chat), before they press enter or open any page, and every time they type one. Turn it on for a child under **Controls**. It watches only the line being typed right now, checks it against the same list (so tricky spellings, words split with spaces or dots, and backwards words count too), and sends a notification and a screenshot the instant one matches. Nothing else they type is ever kept or sent — only the matched word, and never a password. It works on Linux and Windows, only while that child is the one using the computer, never an adult. Keys held down in a game are not taken for words: a word made only of left-hand keys (W, A, S, D and around) does not count while a game is played that way, unless it is sent with Enter or the line has other writing in it.
- **What kind of message it was**: besides bad words, Curfew notices messages that need a parent's look, typed or searched, in English, Urdu and Hindi, and says which kind under the alert: **a love message** ("I love you", "luv u", "be my gf", "tumse pyar hai"), **what strangers ask children for** ("send me a pic", "don't tell your parents", "delete this chat", "free robux"), **about hurting themselves** ("kms", "I want to die"), **a threat** ("kys", "I will kill you") and **about drugs** ("vape", "smoke weed"). A love message is also told when it is meant kindly ("love you mom"). Short everyday words kids use all day ("bc", "damn") are left out on purpose. Text that is pasted, not typed, is not seen.

### Safe from the start

When you pair your phone with a computer, every child account on it gets **Only installed programs**, the **Adult filter**, **Block AI sites** (all the time), **1.5 hours of screen time a day** and **Only with my approval** turned on by themselves; so does a child account made later. Change or turn off any of them on that child's Rules tab, or add more time for one day. Since 1.4.1 a child already on the computer also gets the adult filter, the AI block and the 1.5 hours once, unless you had already set a daily limit or an AI rule for them; what you change after that stays.

**Only installed programs** ends a program that sits in a folder the child can change (Downloads, the Desktop, a USB stick). On Windows, since 1.5.10, a folder outside Program Files that an administrator made and children can only read (for example `C:\Games`) counts as installed, so games put there just work.

You are always told when a child searches for something bad (also spelled in a tricky way, like p0rn), with a screenshot of that moment when screenshots are on. There is no switch to forget.

### When a computer is off

Open a computer that is shut down or away from home: its children are still listed, with what it last told your phone, its screen time, apps, websites and recent screenshots. You can change its rules: block an app, set a limit or a bedtime, turn the filters on or off. The page says how many changes are waiting. The computer makes them the moment it comes on, even if your phone is not at home then, and nothing is ever done twice. Things that only make sense right now (shut down, lock, log in) need the computer on.

### Passwords

On a child's (or an administrator's) **Controls** tab, **Show password** shows that account's password after your fingerprint, and hides it again after 30 seconds. The computer knows a password once it was typed at the login screen (Ubuntu), or in **Set account passwords** (Windows). You can also type one in the app: the computer checks it before keeping it. On Windows that is also what lets the phone log the account in, administrators included.

On Windows, an account that signs in with a Microsoft account (an Outlook or Hotmail address) needs that account's own password, the one used on the Microsoft website, not the PIN. Set account passwords finds the address by itself. If Windows refuses a password that works on account.microsoft.com, it was changed after Windows last saw it: sign in to Windows once with it (at the login screen, **Sign-in options**, then the key) and try again. If there is no key there, first turn off **"For improved security, only allow Windows Hello sign-in for Microsoft accounts on this device"** in **Settings > Accounts > Sign-in options** and restart.

After an update or a restart, Windows sometimes signs the last account in by itself and leaves it at the lock screen. Curfew does not count that as a login: you are told only when someone unlocks it.

### Open hours

For when you are out: on an account's page, **Open hours** sets times when that child can start the computer, click their name and be let in with no password. On Windows the login screen shows it as **name (open now)**; the plain name beside it still asks for the password. Add as many times as you need; for each the app asks **just once** (a date, removed by itself afterwards) or **every week** (the days you choose), and the account's page lists them all.

When the time ends the account is logged out or the computer shuts down, whenever they began. If they never logged in, the computer is left as it is. If the computer is off when you set the times, the change waits on your phone and arrives when it comes back on, as long as your phone can still reach the internet or the home Wi-Fi by then. Anyone at the computer during those times can click the name, so choose times when that is fine.

### Internet for one account

On an account's page, **Internet** turns the internet off for that account only: now, or after a countdown. The laptop itself stays connected (so the app keeps working) and other accounts are not affected. It stays off across restarts until you turn it back on. Admin accounts can never be turned off. Wi-Fi or cable makes no difference.

What the status line means:

| It says | Meaning |
|---|---|
| *Name* is using it | That person is logged in and in front of it |
| On, nobody logged in | The laptop is at the login screen |
| Off | Shut down, asleep, or not connected to the Wi-Fi |
| Shut down / Asleep / Restarting… | The laptop said so as it went |
| This phone is not on Wi-Fi / not on the home Wi-Fi | Curfew only works at home, on the same Wi-Fi as the laptops |
| On, but Curfew is not running on it | Restart the laptop; if it stays, run `sudo apt install --reinstall curfew` |
| Needs pairing again | The laptop was reinstalled. Remove it in the app and pair it again |

## Removing things

**Remove a laptop from your phone:** open the laptop in the app, scroll down, tap **Remove this computer**. It disappears at once. You do not need to be at home; the phone tells the laptop quietly the next time it can reach it.

**Remove a phone from a laptop** (a lost or replaced phone): on the laptop type

```
sudo curfew phones
```

to see the list, then

```
sudo curfew unpair 2
```

using the number (or the name) from the list. That phone can no longer control the laptop, and the laptop disappears from that phone's app the next time it is opened at home.

## Changing the Wi-Fi later

After installing, only an admin account can change the network. In the other accounts the network switches and settings simply do nothing; they do not ask for a password, so your password is never typed in a child's account. To join a new Wi-Fi, log in to your admin account and connect as usual; the network is then available in every account. On Windows only the networks joined that way can be used, at the login screen too: a network joined any other way stays blocked until you join it from your admin account. The Wi-Fi and airplane-mode buttons are gone from the Windows login and lock screens. If a child deletes ("forgets") one of your saved networks, Curfew puts it back within a few seconds; to remove a network for good, forget it from your admin account. To give everyone that freedom back: `sudo rm /etc/polkit-1/rules.d/10-curfew-network.rules`.

## Using it away from home

Nothing to set up: once a phone has reached a computer at home, it reaches it from anywhere too, over mobile data or another Wi-Fi. Each computer keeps a small connection to Curfew's relay, and everything on it is sealed with the key from pairing, so the relay can pass messages on but cannot read or change them. At home the phone still talks to the computer directly, and that keeps working if the relay is down. Away from home the app asks a little less often, about every 15 seconds. Notifications arrive within seconds and the phone keeps no connection of its own open, which saves battery; this needs Google Play on the phone (without it, the app stays connected on its own as before).

### Using Tailscale instead

You don't need Tailscale. If you already use it, it keeps working: install it on the computer and the phone, then remove the computer in the app, run `sudo curfew pair`, and add it again with **type the address**, using its `100.` address.
## After reinstalling Ubuntu on a laptop

Install the service again (step 1) and pair again (step 3). In the app the old entry shows **Needs pairing again**; remove it.

## Uninstalling

On the laptop:

```
sudo apt purge curfew
```

It removes the service and everything it set up or stored, and the laptop is as it was before: the login screen asks for passwords as usual, anyone may change the Wi-Fi again, and no account has its internet blocked. On the phone, remove the laptop in the app, or simply uninstall the app.

## If something does not work

- **The laptop shows Off but it is on.** Is the laptop on the Wi-Fi in the account that is logged in? See the Wi-Fi warning in step 1. Is your phone on the same Wi-Fi (not mobile data, not a guest network)?
- **Check the service on the laptop:** `sudo curfew status` shows whether it is running, the paired phones, the timer and the accounts.
- **LocalSend (or a similar sharing app) cannot send to a Windows PC.** The first time such an app opens in a child's account, Windows asks "Allow access?". A child cannot answer that, so until version 1.5.3 Windows blocked the app. Curfew now allows these apps itself, for your home network only, a few seconds after the question appears; the child can click either button. Update Curfew on that PC and open the app once more. Sharing still needs both devices on the same Wi-Fi: a guest network, or a router with "AP isolation" (or "client isolation") turned on, keeps devices from seeing each other.
- **The scanner says it is not ready.** The scanner is a small part of Google Play services that downloads the first time. Wait a minute with internet on and try again, or type the address and code.

## What Curfew cannot stop

It is a remote control, not a lock. A determined child can still:

- turn the computer off by holding the power button for a few seconds or pulling the plug; no program can stop that, but your phone is told when it is back on, and who was using it. **Only you can turn it off** stops every other way. If the BIOS has a setting such as "After power loss: turn on", the computer comes back by itself when the plug goes back in
- turn the laptop back on after you shut it down (lock or log out their account, or set the timer again)
- cut the laptop off from the network with a Wi-Fi switch on the laptop's case, or by pulling the cable on a desktop; the app then shows **Off** and you cannot reach it, including for a timer you have not yet set (a timer that is already running still fires, it lives on the laptop). **Airplane mode no longer works for this:** in a standard account its button is gone from the menu at the top right (from the next login after installing), and if it is switched on any other way (the Settings app, a key on the keyboard, the login screen) the laptop turns its Wi-Fi back on within a moment, tells them so and tells your phone; after three tries in two minutes it locks the screen. In an admin account airplane mode works as usual. They can also no longer join another Wi-Fi, type a new Wi-Fi password, forget a network, change the address or DNS, or turn Wi-Fi off: after installing, only an admin account can do any of that
- start the laptop from a USB stick or another system if the firmware (BIOS) allows it
- learn the admin password; anyone with it can remove Curfew
- on Ubuntu, become administrator without any password by starting the laptop in recovery mode (hold Shift or press Esc while it starts). Only a password on the boot menu (GRUB) stops this. On Windows, Curfew turns off Windows' recovery menu while it is installed, because its command prompt and "Reset this PC" ask for no password (Shift + Restart reaches them from any account); Safe Mode still runs Curfew. Removing Curfew turns the recovery menu back on. To use recovery while Curfew is installed, an administrator can run `reagentc /enable` and restart.
- move the clock forward in the BIOS while the computer has no internet and your phone cannot reach it. Curfew goes by the real time, not the computer's clock: it asks a large website (Google, or Cloudflare if Google does not answer) every few minutes, and sends nothing about you or the computer, and otherwise your phone tells it the time whenever it talks to the computer. If the clock is wrong by over 5 minutes you get a notice. Moving the clock back does not help them even with no internet, because Curfew remembers the last real time it saw

With only the password of their own standard account they cannot stop, change or remove Curfew, read its keys, or turn their internet back on.

---

## Blocked websites and private windows

On a computer's page, **Blocked websites** lists the sites children cannot open. Type a site (for
example `youtube.com`), or long-press a page in a browser's history and choose **Block**. A site is
blocked with everything under it (`youtube.com` also blocks `www.youtube.com` and `m.youtube.com`). Each
child's page has its own **Blocked websites** too, for sites only that account may not open.
A service's other addresses come with it: blocking `discord.com` also blocks `discord.gg`, and `youtube.com` also blocks `youtu.be`. The same name under other endings (`discord.pk`, `youtube.co.uk`) is blocked too.

**At once.** When you block a site, a child who has it open is cut off within about two seconds: a chat stops, a video stops loading, and the page cannot be refreshed. The browser does not need to be closed. On Windows, Edge may take up to 15 minutes before it shows its own "blocked" page; the site does not work in the meantime.

**Only these websites.** Instead of blocking sites one by one, you can list the only sites a
child may open and block the whole rest of the web. On a computer's or a child's **Websites** screen,
add a site under **Only these websites** (for example `google.com`). While that list has
anything in it, every other site is blocked. The browser checks the address before it opens, so a VPN
does not get around it — whatever the network does, only the sites you listed load. The computer's
allow list and a child's own are used together. Clear the list to go back to the ordinary blocklist.

Allow-only works inside the web browsers. Other programs, such as Microsoft Teams (which has a YouTube tab
inside it) or Zoom, are not browsers: to stop a site in **every** program, add it under **Block
websites** as well. That list is enforced by the computer's firewall for the whole account.

**Set for class.** On a child's **Safety** tab, **For class** does it all in one tap: only Zoom, Teams,
Gmail, Google Classroom, Docs, Drive, Meet and DuckDuckGo open in the browsers; games, chat apps,
mod tools, cheats, VPNs, video apps and Terminal are closed; and YouTube, TikTok, Instagram, Snapchat, Twitch,
Netflix and Discord are blocked in every program, also inside Teams. **For games** opens the web,
YouTube, TikTok, Twitch and Discord again and allows games, chat and video apps; cheats, cracks, VPNs and Terminal
stay closed. It keeps any site you blocked yourself (Instagram, Snapchat and Netflix stay blocked after a class until
you open them), and lets Minecraft (TLauncher too) and Roblox start
under **Only installed programs** by allowing their own folders.

The switch
**Block private windows** turns off private and incognito windows for children, so every page they
open stays in the history. Administrators are never limited. Airplane mode is hidden in children's accounts (top-right menu and Settings) and on the login screen; children cannot switch Bluetooth on or off either, and its button is hidden from them.

**A Bluetooth speaker for class (Linux).** Pair the speaker once from your own administrator account. In a
child's account Curfew then keeps Bluetooth on, connects the speaker by itself whenever it is switched on
(it keeps looking every 15 seconds), makes it the computer's sound output, and keeps the speaker and every
program at half volume or louder, never muted. If a child turns it down it goes straight back up and you
are told ("tried to turn the speaker down"). Children cannot pair, remove or disconnect devices. In your
own account nothing is changed: Wi-Fi and Bluetooth are yours to change. Children reach the internet through the computer's own cable and
Wi-Fi, one or both at once, but never through a network plugged in by USB: a phone's tethering, a USB network adapter or a USB Wi-Fi stick. A USB network adapter or dock that is connected while you are logged in to an admin account is remembered as yours, and then children can use it too. When both the cable and Wi-Fi are connected, the computer uses the cable and moves to Wi-Fi by itself if the cable goes. On Windows, Wi-Fi normally disconnects while a cable is in, so the move takes a few seconds while it reconnects. Your phone keeps reaching the computer through the move: from version 1.5.7 Curfew notices the change at once instead of after a minute or two of showing Off.

**On Windows website blocking is thinner.** It tells Windows itself to find nothing for a blocked site and every address under it, and adds the settings of Edge, Chrome, Brave and Firefox. That works for programs that ask Windows where a site is, but only while a child is on the screen, not per account. Since 1.6.3 a child's programs cannot look up addresses on their own (their own DNS, or DNS over HTTPS), so phone emulators and other apps keep to the list too. A built-in VPN or Tor still gets past it: block those under **VPNs and Tor**. Firefox, Chrome and Edge private windows are blocked (Brave gets the same settings, not yet seen working); a browser Curfew does not know about is not.

### Class times

On a child's **Time** tab, **Class times** is the child's timetable. For each class choose when it is (every week on some days, or once) and the app it is held on: Zoom, Teams, Google Meet, Webex, GoTo Meeting, Jitsi, WhatsApp or Discord. During a class only its own app is open; the other meeting apps and their websites are closed. With Teams from 11 to 12 and Zoom from 3 to 3:30, Zoom cannot be opened in the first class and Teams cannot be opened in the second. The app opens by itself 5 minutes before the class, also when you blocked it, and is blocked again afterwards.

- **Only class during class** (on at first) closes everything **For class** closes while a class is on: games, chat, video and other websites. When the class ends, everything is as you had set it. Add the school's own websites below it.
- **Meeting apps only for classes** keeps Zoom, Teams and the others closed at all other times. A class that runs late has 10 more minutes.

To close or open one meeting app always, use the **Meeting apps** switches on the **Apps** tab. A meeting in a browser tab that was already open when the class ends can go on until the tab is closed.

## Which phones and computers

- Phone: Android 8.0 or newer (one app for every phone, Samsung's older ones included). No iPhone.
- Computer: Ubuntu 20.04 or newer, Debian 12 or 13, Fedora, Arch, Windows 10 or 11.
- To pair, the phone and the computer must be on the same home Wi-Fi (a guest Wi-Fi usually keeps them apart). After that the phone reaches the computer from anywhere.
