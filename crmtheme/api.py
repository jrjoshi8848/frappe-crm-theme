import json

import frappe

from crmtheme.theme_constants import THEME_LIST_FIELDS


def _is_admin() -> bool:
    return "System Manager" in frappe.get_roles(frappe.session.user)


def _clear_default_themes(except_name: str | None = None) -> None:
    for name in frappe.get_all("CRM Theme", filters={"is_default": 1}, pluck="name"):
        if name != except_name:
            frappe.db.set_value("CRM Theme", name, "is_default", 0)


@frappe.whitelist()
def get_all_themes() -> list[dict]:
    if not _is_admin():
        frappe.throw("Not permitted", frappe.PermissionError)
    return frappe.get_all(
        "CRM Theme",
        fields=THEME_LIST_FIELDS,
        order_by="creation asc",
    )


@frappe.whitelist()
def save_theme(theme_data: str) -> dict:
    if not _is_admin():
        frappe.throw("Not permitted", frappe.PermissionError)

    data = json.loads(theme_data) if isinstance(theme_data, str) else theme_data
    name = data.get("name")
    if name and frappe.db.exists("CRM Theme", name):
        doc = frappe.get_doc("CRM Theme", name)
    else:
        doc = frappe.new_doc("CRM Theme")

    doc.update(data)
    doc.save(ignore_permissions=True)

    if doc.is_default:
        _clear_default_themes(doc.name)

    frappe.db.commit()
    return doc.as_dict()


@frappe.whitelist()
def delete_theme(theme_name: str) -> None:
    if not _is_admin():
        frappe.throw("Not permitted", frappe.PermissionError)
    frappe.delete_doc("CRM Theme", theme_name, ignore_permissions=True)
    frappe.db.commit()


@frappe.whitelist()
def set_default_theme(theme_name: str) -> None:
    if not _is_admin():
        frappe.throw("Not permitted", frappe.PermissionError)
    _clear_default_themes()
    frappe.db.set_value("CRM Theme", theme_name, "is_default", 1)
    frappe.db.commit()


@frappe.whitelist()
def get_published_themes() -> list[dict]:
    return frappe.get_all(
        "CRM Theme",
        filters={"is_published": 1},
        fields=THEME_LIST_FIELDS,
        order_by="creation asc",
    )


@frappe.whitelist()
def get_active_theme() -> dict:
    user = frappe.session.user
    user_theme = frappe.db.get_value("CRM User Theme", user, "theme")
    if user_theme and frappe.db.exists("CRM Theme", user_theme):
        return frappe.get_doc("CRM Theme", user_theme).as_dict()

    defaults = frappe.get_all(
        "CRM Theme", filters={"is_default": 1}, fields=["*"], limit=1
    )
    return defaults[0] if defaults else {}


@frappe.whitelist()
def set_user_theme(theme_name: str) -> dict:
    user = frappe.session.user
    if not frappe.db.exists("CRM Theme", theme_name):
        frappe.throw("Theme not found", frappe.DoesNotExistError)

    if frappe.db.exists("CRM User Theme", user):
        frappe.db.set_value("CRM User Theme", user, "theme", theme_name)
    else:
        doc = frappe.new_doc("CRM User Theme")
        doc.user = user
        doc.theme = theme_name
        doc.insert(ignore_permissions=True)

    frappe.db.commit()
    return {"status": "ok", "theme": theme_name}
