---
name: expense
description: 公司差旅报销流程。用户要报销、提交发票、问报销怎么填时使用。
---
# 差旅报销

1. 用 read_invoice 读发票，核对抬头必须是公司全称（见 references/policy.md 第 10 条）。
2. 住宿超过标准的，在说明里写清楚原因。
3. 把要提交的内容念给员工听，员工确认后，才调用 submit_expense。
4. 要算多张发票的合计时，运行 scripts/total.py。
