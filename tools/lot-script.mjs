// Evaluates Capcom's inline `setIotList(...)` and `setArmorList(...)` lot table scripts
// verbatim from `archive/common/js/common.js` lines 579-636 inside a locked VM sandbox.
import vm from 'node:vm';

function buildListHtml(arr, physLabel, magLabel) {
  if (!arr || typeof arr !== 'object') return '';
  let out = '<ul>';
  for (const name of Object.keys(arr)) {
    const lot = arr[name];
    if (!lot || typeof lot !== 'object') continue;
    const iconBack = lot.icon_back ?? '';
    const iconName = lot.icon_name ?? '';
    const iconGrade = lot.icon_grade ?? '';
    const region = lot.region_name ?? '';
    const category = lot.category_name ?? '';
    const physElem = lot.physical_element !== undefined && lot.physical_element !== '' ? `element${lot.physical_element}` : '';
    const magElem = lot.magic_element !== undefined && lot.magic_element !== '' ? `element${lot.magic_element}` : '';

    out += '<li><div class="_parts_informationArticle"><div class="_parts_ui_item_date item_date"><div class="detail_itemIcon">';
    out += `<img src="/common/img/item/bg/${iconBack}" width="64" height="64" alt="" />`;
    out += `<img src="../../img/payment/${iconName}" width="64" height="64" alt="" />`;
    if (iconGrade) {
      out += `<img src="../../img/payment/${iconGrade}" width="64" height="64" alt="" />`;
    }
    out += '</div><div class="detail_date_area"><ul>';
    out += `<li class="region_name">${region}</li><li class="item_name">${name}</li><li class="category_name">${category}</li>`;
    out += `<li class="item_param"><dl class="physical_attack"><dt>${physLabel}<div class="_parts_icon_element ${physElem}"></div></dt><dd>${lot.physical_attack ?? ''}</dd></dl>`;
    out += `<dl class="magic_attack"><dt>${magLabel}<div class="_parts_icon_element ${magElem}"></div></dt><dd>${lot.magic_attack ?? ''}</dd></dl></li></ul></div>`;
    out += `<div class="item_date_detail mb10"><div class="exObi">Item Rank <span>${lot.item_rank ?? ''}</span></div>`;
    out += `<div class="job_name">${lot.job_name ?? ''}<div class="job_level">${lot.job_level ?? ''}</div></div>`;
    out += '<div class="ttl_gold">STATUS</div><div class="_parts_ui_statusList"><ul>';
    if (lot.status && typeof lot.status === 'object') {
      for (const k of Object.keys(lot.status)) {
        const val = lot.status[k];
        if (val === 'none') {
          out += '<li class="single"><dl><dt>　</dt><dd><span>　</span></dd></dl></li>';
        } else {
          out += `<li class="single"><dl><dt>${k}</dt><dd><span>${val}</span></dd></dl></li>`;
        }
      }
    }
    out += '</ul></div></div></div></div></li>';
  }
  out += '</ul>';
  return out;
}

export function expandLotScript(code) {
  if (!code || (!code.includes('setIotList(') && !code.includes('setArmorList('))) {
    return '';
  }
  let html = '';
  const sandbox = {
    isNF: false,
    document: {
      write(s) {
        html += String(s);
      },
    },
    setIotList(arr) {
      html += buildListHtml(arr, '物理攻撃力', '魔法攻撃力');
    },
    setArmorList(arr) {
      html += buildListHtml(arr, '物理防御力', '魔法防御力');
    },
  };
  vm.runInNewContext(code, sandbox, { timeout: 250 });
  return html;
}
