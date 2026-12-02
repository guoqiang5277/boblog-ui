/**
 * Bo-Blog UI 组件 - 文件选择框 (input-file)
 *
 * 功能：
 *   - 选择文件后，把文件名写入 .boblog-input-file-name
 *   - 多选时显示「已选择 N 个文件」，未选时恢复初始文字（如「未选择文件」）
 *   - 已选择文件时给容器加 .boblog-input-file-selected（按钮与文件名变绿色），未选时移除
 *   - 表单重置（reset）后自动恢复初始文字
 *   - 事件委托在 document 上，动态插入的文件框无需再次初始化
 *
 * HTML 结构约定：
 *   <label class="boblog-input-file">
 *       <input type="file" class="boblog-input-file-input">
 *       <span class="boblog-input-file-btn">选择文件</span>
 *       <span class="boblog-input-file-name">未选择文件</span>
 *   </label>
 *
 * 公开 API：
 *   BoblogUI.inputFile.init([container])  — 同步指定容器（默认 document）内所有文件框的文件名显示
 *   BoblogUI.inputFile.update(input)      — 同步单个文件框（用代码清空 input.value 后调用）
 *
 * 依赖：
 *   - src/controls/input-file.scss（文件选择框样式）
 */

(function () {
    'use strict';

    /* 确保全局命名空间存在 */
    window.BoblogUI = window.BoblogUI || {};

    /**
     * 同步单个文件框的文件名显示
     * @param {HTMLInputElement} input — .boblog-input-file-input 元素
     */
    function update(input) {
        if (!input) return;
        var wrap = input.closest('.boblog-input-file');
        if (!wrap) return;
        var nameEl = wrap.querySelector('.boblog-input-file-name');
        if (!nameEl) return;

        /* 首次记录初始文字，作为未选文件时的显示 */
        if (nameEl.dataset.empty === undefined) {
            nameEl.dataset.empty = nameEl.textContent;
        }

        var files = input.files;
        var text;
        if (!files || files.length === 0) {
            text = nameEl.dataset.empty;
        } else if (files.length === 1) {
            text = files[0].name;
        } else {
            text = '已选择 ' + files.length + ' 个文件';
        }
        var selected = !!(files && files.length > 0);
        nameEl.textContent = text;
        nameEl.title = selected ? text : '';

        /* 已选择文件时容器变绿色 */
        wrap.classList.toggle('boblog-input-file-selected', selected);
    }

    /**
     * 同步指定容器内所有文件框
     * @param {HTMLElement} [root=document] — 搜索范围
     */
    function init(root) {
        root = root || document;
        var inputs = root.querySelectorAll('.boblog-input-file-input');
        for (var i = 0; i < inputs.length; i++) {
            update(inputs[i]);
        }
    }

    /* 选择文件：事件委托 */
    document.addEventListener('change', function (e) {
        var t = e.target;
        if (t && t.classList && t.classList.contains('boblog-input-file-input')) {
            update(t);
        }
    });

    /* 表单重置：reset 事件触发时值尚未清空，延后一帧再同步 */
    document.addEventListener('reset', function (e) {
        var form = e.target;
        setTimeout(function () { init(form); }, 0);
    });

    /* ============ 公开 API ============ */
    BoblogUI.inputFile = {
        init: init,
        update: update
    };

    /* ============ 自动初始化 ============ */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { init(); });
    } else {
        init();
    }

})();
