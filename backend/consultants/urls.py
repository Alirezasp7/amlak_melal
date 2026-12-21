from django.urls import path
from .views import home, request_detail, dashboard, filing_edit, delete_request, delete_filing, publish_filing, unpublish_filing, RequestListView, TakeRequestView 

app_name = "consultants"

urlpatterns = [
    path("", home, name="home"),
    path("request/<int:ct_id>/<int:pk>", request_detail, name="request_detail"),
    path("dashboard/", dashboard, name="dashboard"),
    path("filing/<int:pk>/edit", filing_edit, name="filing_edit"),
    path("request/<int:ct_id>/<int:pk>/delete", delete_request, name="delete_request"),
    path("filing/<int:pk>/delete", delete_filing, name="delete_filing"),
    path("filing/<int:pk>/publish", publish_filing, name="publish_filing"),
    path("filing/<int:pk>/unpublish", unpublish_filing, name="unpublish_filing"),
    #Api
    path("request/list", RequestListView.as_view(), name="request_list"),
    path("request/<int:ct_id>/<int:pk>/take", TakeRequestView.as_view(), name="take_request")
]