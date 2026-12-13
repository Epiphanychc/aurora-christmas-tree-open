import { PERSONAL_CONFIG } from '../config/personal';
import { customStore, type StoredTextConfig } from '../storage/CustomStore';
import { getPlaceholderPhotoDataUrl } from '../utils/placeholderPhoto';

export interface CustomizerCallbacks {
  onOpenChange: (open: boolean) => void;
  onConfigSaved: () => void;
  onBgmChanged: (url: string | null, name: string | null) => Promise<void>;
  onResetAll: () => Promise<void>;
  showToast: (msg: string, durationMs?: number) => void;
}

export class CustomizerModal {
  private readonly modal = document.getElementById('customizer-modal')!;
  private readonly closeBtn = document.getElementById('customizer-close-btn')!;
  private readonly memoryGrid = document.getElementById('customizer-memory-grid')!;
  private readonly bgmNameEl = document.getElementById('customizer-bgm-name')!;
  private readonly bgmInput = document.getElementById('customizer-bgm-input') as HTMLInputElement;
  private readonly bgmResetBtn = document.getElementById('customizer-bgm-reset-btn')!;
  private readonly saveBtn = document.getElementById('customizer-save-btn')!;
  private readonly resetAllBtn = document.getElementById('customizer-reset-all-btn')!;

  private readonly mountainMsgInput = document.getElementById('cust-mountain-msg') as HTMLInputElement;
  private readonly mountainSubInput = document.getElementById('cust-mountain-sub') as HTMLInputElement;
  private readonly recipientInput = document.getElementById('cust-recipient') as HTMLInputElement;
  private readonly letterHeadingInput = document.getElementById('cust-letter-heading') as HTMLInputElement;
  private readonly letterDateInput = document.getElementById('cust-letter-dateline') as HTMLInputElement;
  private readonly letterBodyInput = document.getElementById('cust-letter-body') as HTMLTextAreaElement;
  private readonly letterSigInput = document.getElementById('cust-letter-signature') as HTMLInputElement;

  private readonly tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.customizer-tab'));
  private readonly panes: Record<string, HTMLElement> = {
    memories: document.getElementById('customizer-pane-memories')!,
    music: document.getElementById('customizer-pane-music')!,
    letter: document.getElementById('customizer-pane-letter')!,
  };

  constructor(private readonly callbacks: CustomizerCallbacks) {
    this.bindEvents();
  }

  private bindEvents(): void {
    this.closeBtn.addEventListener('click', () => this.close());
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });

    this.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.tab || 'memories';
        this.tabs.forEach((t) => t.classList.toggle('active', t === tab));
        Object.entries(this.panes).forEach(([k, pane]) => {
          pane.classList.toggle('active', k === key);
        });
      });
    });

    this.bgmInput.addEventListener('change', async () => {
      const file = this.bgmInput.files?.[0];
      this.bgmInput.value = '';
      if (!file) return;
      try {
        const { url, name } = await customStore.saveBgm(file);
        this.bgmNameEl.textContent = `本地音乐 · ${name}`;
        await this.callbacks.onBgmChanged(url, name);
        this.callbacks.showToast(`♪ 已切换为你的音乐「${name}」`, 3000);
      } catch {
        this.callbacks.showToast('音频读取失败，请换一个 MP3 / WAV / M4A 文件试试', 3200);
      }
    });

    this.bgmResetBtn.addEventListener('click', async () => {
      await customStore.clearBgm();
      this.bgmNameEl.textContent = '内置 · 星夜八音盒';
      await this.callbacks.onBgmChanged(null, null);
      this.callbacks.showToast('♪ 已恢复内置星夜八音盒', 2600);
    });

    this.saveBtn.addEventListener('click', async () => {
      await this.saveFormToStore();
    });

    this.resetAllBtn.addEventListener('click', async () => {
      await customStore.resetAll();
      await this.callbacks.onResetAll();
      this.renderFormFromConfig();
      this.callbacks.showToast('✦ 已恢复默认浪漫示例数据 ✦', 2800);
    });
  }

  public isOpen(): boolean {
    return !this.modal.classList.contains('hidden');
  }

  public open(): void {
    this.renderFormFromConfig();
    this.modal.classList.remove('hidden');
    this.modal.setAttribute('aria-hidden', 'false');
    this.callbacks.onOpenChange(true);
  }

  public close(): void {
    if (!this.isOpen()) return;
    this.modal.classList.add('hidden');
    this.modal.setAttribute('aria-hidden', 'true');
    this.callbacks.onOpenChange(false);
  }

  private renderFormFromConfig(): void {
    // 1. Render 9 memory cards
    this.memoryGrid.innerHTML = '';
    PERSONAL_CONFIG.memories.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'cust-mem-card';

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'cust-mem-thumb-wrap';

      const img = document.createElement('img');
      img.className = 'cust-mem-thumb';
      img.alt = item.title;
      const fallbackUrl = getPlaceholderPhotoDataUrl(item);
      img.onerror = () => {
        img.onerror = null;
        img.src = fallbackUrl;
      };
      img.src = customStore.hasCustomPhoto(item.id) ? item.photo : fallbackUrl;

      const numBadge = document.createElement('span');
      numBadge.className = 'cust-mem-num';
      numBadge.textContent = `✦ ${String(item.id).padStart(2, '0')}`;

      const photoActions = document.createElement('div');
      photoActions.className = 'cust-mem-photo-actions';

      const uploadLabel = document.createElement('label');
      uploadLabel.className = 'cust-mini-btn';
      uploadLabel.textContent = '上传照片';

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/*';
      fileInput.hidden = true;
      uploadLabel.appendChild(fileInput);

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'cust-mini-btn cust-mini-clear';
      clearBtn.textContent = '还原';
      clearBtn.style.display = customStore.hasCustomPhoto(item.id) ? 'inline-flex' : 'none';

      fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        fileInput.value = '';
        if (!file) return;
        try {
          const url = await customStore.savePhoto(item.id, file);
          img.src = url;
          clearBtn.style.display = 'inline-flex';
          this.callbacks.showToast(`✦ 已更新第 ${item.id} 颗水晶球的照片`, 2400);
        } catch {
          this.callbacks.showToast('图片处理失败，请换一张 JPG / PNG 试试', 2800);
        }
      });

      clearBtn.addEventListener('click', async () => {
        await customStore.clearPhoto(item.id);
        img.src = getPlaceholderPhotoDataUrl(item);
        clearBtn.style.display = 'none';
        this.callbacks.showToast(`已还原第 ${item.id} 颗水晶球的默认插画`, 2200);
      });

      photoActions.append(uploadLabel, clearBtn);
      thumbWrap.append(img, numBadge, photoActions);

      const fields = document.createElement('div');
      fields.className = 'cust-mem-fields';

      const rowTop = document.createElement('div');
      rowTop.className = 'cust-mem-row';

      const dateInput = document.createElement('input');
      dateInput.type = 'text';
      dateInput.className = 'cust-input cust-input-date';
      dateInput.value = item.date;
      dateInput.placeholder = '日期';
      dateInput.dataset.memId = String(item.id);
      dateInput.dataset.field = 'date';

      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.className = 'cust-input cust-input-title';
      titleInput.value = item.title;
      titleInput.placeholder = '回忆标题';
      titleInput.dataset.memId = String(item.id);
      titleInput.dataset.field = 'title';

      rowTop.append(dateInput, titleInput);

      const captionInput = document.createElement('textarea');
      captionInput.className = 'cust-textarea';
      captionInput.rows = 2;
      captionInput.value = item.caption;
      captionInput.placeholder = '写下一句关于这张照片的悄悄话…';
      captionInput.dataset.memId = String(item.id);
      captionInput.dataset.field = 'caption';

      fields.append(rowTop, captionInput);
      card.append(thumbWrap, fields);
      this.memoryGrid.appendChild(card);
    });

    // 2. Render BGM status
    const bgmInfo = customStore.getCustomBgmInfo();
    this.bgmNameEl.textContent = bgmInfo.name ? `本地音乐 · ${bgmInfo.name}` : '内置 · 星夜八音盒';

    // 3. Render Mountain Reveal & Love Letter fields
    this.mountainMsgInput.value = PERSONAL_CONFIG.mountainReveal.message;
    this.mountainSubInput.value = PERSONAL_CONFIG.mountainReveal.subtitle;
    this.recipientInput.value = PERSONAL_CONFIG.recipientName;
    this.letterHeadingInput.value = PERSONAL_CONFIG.loveLetter.heading;
    this.letterDateInput.value = PERSONAL_CONFIG.loveLetter.dateLine;
    this.letterBodyInput.value = PERSONAL_CONFIG.loveLetter.paragraphs.join('\n');
    this.letterSigInput.value = PERSONAL_CONFIG.loveLetter.signature;
  }

  private async saveFormToStore(): Promise<void> {
    const memoriesMeta = PERSONAL_CONFIG.memories.map((m) => {
      const dateEl = this.memoryGrid.querySelector<HTMLInputElement>(
        `input[data-mem-id="${m.id}"][data-field="date"]`
      );
      const titleEl = this.memoryGrid.querySelector<HTMLInputElement>(
        `input[data-mem-id="${m.id}"][data-field="title"]`
      );
      const captionEl = this.memoryGrid.querySelector<HTMLTextAreaElement>(
        `textarea[data-mem-id="${m.id}"][data-field="caption"]`
      );
      return {
        id: m.id,
        date: (dateEl?.value || m.date).trim(),
        title: (titleEl?.value || m.title).trim(),
        caption: (captionEl?.value || m.caption).trim(),
      };
    });

    const rawLines = this.letterBodyInput.value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const cfg: StoredTextConfig = {
      recipientName: this.recipientInput.value.trim() || PERSONAL_CONFIG.recipientName,
      senderName: PERSONAL_CONFIG.senderName,
      mountainReveal: {
        message: this.mountainMsgInput.value.trim() || 'I love you',
        subtitle: this.mountainSubInput.value.trim() || '流星坠落的方向，也是我永远望向你的方向',
      },
      memoriesMeta,
      loveLetter: {
        heading: this.letterHeadingInput.value.trim() || '致我最爱的你',
        dateLine: this.letterDateInput.value.trim() || '2026 年圣诞夜 · 极光流星雨下',
        paragraphs: rawLines.length > 0 ? rawLines : PERSONAL_CONFIG.loveLetter.paragraphs,
        signature: this.letterSigInput.value.trim() || PERSONAL_CONFIG.loveLetter.signature,
      },
    };

    await customStore.saveTextConfig(cfg);
    this.callbacks.onConfigSaved();
    this.close();
    this.callbacks.showToast('✦ 专属定制已保存并生效，点开水晶球看看吧 ✦', 3000);
  }
}
