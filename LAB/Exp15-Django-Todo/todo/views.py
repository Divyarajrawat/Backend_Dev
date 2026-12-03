from django.shortcuts import get_object_or_404, redirect, render
from .forms import TodoForm
from .models import TodoItem


def task_list(request):
    if request.method == "POST":
        form = TodoForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("todo:task_list")
    else:
        form = TodoForm()

    status = request.GET.get("status", "all")
    tasks = TodoItem.objects.all()
    if status == "open":
        tasks = tasks.filter(completed=False)
    elif status == "done":
        tasks = tasks.filter(completed=True)

    return render(request, "todo/task_list.html", {"tasks": tasks, "form": form, "status": status})


def toggle_task(request, pk):
    task = get_object_or_404(TodoItem, pk=pk)
    if request.method == "POST":
        task.completed = not task.completed
        task.save()
    return redirect("todo:task_list")


def delete_task(request, pk):
    task = get_object_or_404(TodoItem, pk=pk)
    if request.method == "POST":
        task.delete()
    return redirect("todo:task_list")
