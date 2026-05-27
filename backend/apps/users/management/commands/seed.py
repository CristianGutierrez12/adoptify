from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from apps.users.models import User
from apps.shelters.models import Shelter
from apps.pets.models import Pet
from apps.vet.models import VetRecord

class Command(BaseCommand):
    help = "Carga datos de ejemplo"
    def handle(self, *args, **kw):
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser("admin","admin@adoptify.com","admin123", role="ADMIN")
        sh_user, _ = User.objects.get_or_create(username="refugio1", defaults={"email":"r@a.com","role":"SHELTER","city":"Bucaramanga"})
        sh_user.set_password("refugio123"); sh_user.save()
        adopter, _ = User.objects.get_or_create(username="adoptante1", defaults={"email":"a@a.com","role":"ADOPTER","city":"Bucaramanga"})
        adopter.set_password("adoptante123"); adopter.save()
        shelter, _ = Shelter.objects.get_or_create(owner=sh_user, defaults={"name":"Patitas Felices","city":"Bucaramanga","description":"Refugio de mascotas rescatadas."})
        samples = [
            ("Luna","DOG","Mestizo",2,"M"),
            ("Milo","CAT","Siames",1,"S"),
            ("Rocky","DOG","Labrador",4,"L"),
            ("Nala","CAT","Persa",3,"S"),
        ]
        for n,sp,br,ag,sz in samples:
            p, created = Pet.objects.get_or_create(shelter=shelter, name=n, defaults={"species":sp,"breed":br,"age_years":ag,"size":sz,"description":f"{n} busca hogar."})
            if created:
                VetRecord.objects.create(pet=p, vaccine="Triple felina/canina", applied_on=timezone.now().date()-timedelta(days=200), next_due=timezone.now().date()+timedelta(days=160))
        self.stdout.write(self.style.SUCCESS("Datos de ejemplo creados."))
