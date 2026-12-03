from django.test import TestCase
from django.urls import reverse
from .models import TodoItem


class TodoAppTests(TestCase):
    def test_create_and_toggle_todo(self):
        res = self.client.post(reverse("todo:task_list"), {"title": "Study Django ORM", "priority": "high"})
        self.assertEqual(res.status_code, 302)
        item = TodoItem.objects.get(title="Study Django ORM")
        self.assertFalse(item.completed)

        self.client.post(reverse("todo:toggle_task", args=[item.pk]))
        item.refresh_from_db()
        self.assertTrue(item.completed)
