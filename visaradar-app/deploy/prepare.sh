#!/usr/bin/env bash
set -u
REMOTE_DIR=$(cd "${1:?remote dir required}" && pwd)
APP="$REMOTE_DIR/visaradar-app"
cd "$APP" || exit 1
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
if ! grep -q '^APP_KEY=base64:' .env 2>/dev/null; then
  cp -n .env.example .env
  sed -i 's/^APP_DEBUG=true/APP_DEBUG=false/' .env
  PHPBIN=""
  for cand in /usr/bin/php8.2 /usr/bin/php8.3 /usr/bin/php8.4 /usr/bin/php /usr/local/bin/php; do
    if [ -x "$cand" ]; then PHPBIN="$cand"; break; fi
  done
  if [ -z "$PHPBIN" ]; then
    PHPBIN=$(ls /usr/bin/php8.* 2>/dev/null | sort -V | tail -1)
  fi
  if [ -n "$PHPBIN" ]; then
    echo "Using $PHPBIN for key:generate"
    "$PHPBIN" -v | head -1
    "$PHPBIN" artisan key:generate --force
  else
    echo "WARNING no php cli found"
    ls /usr/bin/php* 2>/dev/null || true
  fi
fi
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
chmod -R 775 storage bootstrap/cache || true
grep -q '^APP_KEY=base64:' .env && echo "APP_KEY present" || echo "WARNING APP_KEY still missing"

# Clean-URL shims: the host nginx does not route /visaradar/ or
# /visaradar/opportunities/{slug}/ to index.php, so static redirect pages
# are generated for the landing page and every opportunity article.
# This also writes visaradar/sitemap.xml with the clean URLs.
VR_DIR="$REMOTE_DIR/visaradar"
mkdir -p "$VR_DIR/opportunities"
cat > "$VR_DIR/index.html" << 'HTML'
<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<title>ویزا رادار | فرصت های ویزا برای ایرانی ها</title>
<link rel="canonical" href="https://aifreelancekit.com/visaradar/">
<meta http-equiv="refresh" content="0;url=index.php">
<script>location.replace('index.php' + location.hash);</script>
</head><body><a href="index.php">ویزا رادار</a></body></html>
HTML
SITEMAP="$VR_DIR/sitemap.xml"
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  echo '<url><loc>https://aifreelancekit.com/visaradar/</loc></url>'
} > "$SITEMAP"
for slug in $(grep -o "'slug' => '[^']*'" "$APP/app/Data/Opportunities.php" | sed "s/'slug' => '//;s/'//"); do
  mkdir -p "$VR_DIR/opportunities/$slug"
  cat > "$VR_DIR/opportunities/$slug/index.html" << HTML
<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<title>ویزا رادار</title>
<link rel="canonical" href="https://aifreelancekit.com/visaradar/opportunities/$slug/">
<meta http-equiv="refresh" content="0;url=../../index.php?path=opportunities/$slug">
<script>location.replace('../../index.php?path=opportunities/$slug');</script>
</head><body><a href="../../index.php?path=opportunities/$slug">ادامه مقاله</a></body></html>
HTML
  echo "<url><loc>https://aifreelancekit.com/visaradar/opportunities/$slug/</loc></url>" >> "$SITEMAP"
done
echo '</urlset>' >> "$SITEMAP"

# Favicon: real .ico built from the VisaRadar logo, written to the site
# root and to /visaradar/ so /favicon.ico no longer returns 404.
FAVICON_B64='AAABAAMAEBAAAAAAIAA1AwAANgAAACAgAAAAACAA5wkAAGsDAAAwMAAAAAAgAMASAABSDQAAiVBORw0KGgoAAAANSUhEUgAAABAA
AAAQCAIAAACQkWg2AAAC/ElEQVR4nCXS3W9TZRwH8O9zXtpzeujaru3abV1ZabsNhntBuZiLmJCxABpGiEpQY7jBGOLLBYlAdkXE
RIPhwhuzxWC44IJoIkZUItt6wSa0CjMiExzaNgMGbG7Q1bU9z3meHxd8/oYPE4IAEgK6zoDp3PjIxYns34VFKdCRDO8Y7Nv04jvA
M5wLVWUAgxDS5pJI3pw+vmeoGWsiQAJaGr4kPK16oGHfq7HCzKdEZHNHCAc2d4jsse/e9Dd4gLZ4e/KDAw2jn/h2vRzt2dzii6WB
dGOLmZs4SEScc0iimdywN2zC1dn/QmzqrHnsUOjowUgslfjoUP2v54zNz8ehb4y0GHMznwkiyGp2cDACvS0YT8xPuH760go1R4Bw
X5/v/BdWcUz/65xhRZPQUvtei5O4qU2Oj4zlCCZraeDHv1oz+r1v+/ZtiVg01ThfKZ+59od7fWutN12dWqn7NvPoRvaU8sPFrKxY
liWIaPYe9u4MdG1I9fR252/93uyveo3qGx8HHy4x1eS1/80L45Pa7eKy4XE31T9eWdX+ueMuZx/imxPQdKwqU9cCTfW1q9c9MAgE
VPX83IImnFp0bfq5Teu93mChWCjk/1V0q7R8fXh/JfObcjtv7RosO4L9t6wtLBJjPq27M37+yuLOIy/9kpt+ZfeeWq1WWlUnfjxc
51np79aHttQel5nHoJAf7510bezoZn9ePtq1Y7S/t9HrKVmmz3CrRKhWS6XSo7AfVZvpGukuunPfvHKjkr98jBHlX9870N44P7BF
3L8nvR7p0qhi66qiMYUcAbeLVFMZvyQrlD7xeYY5kpaKp57d+u7cQrwu4Ni2JILCiIgAMEaapq4ssZ6Ou5M/n3XXD4FzTkQzueHW
hAmWQKBNDSXV4Do1uE4JJlHXBsR6usy7t04SEec2hJCcO0T0oDDy9v6UPxKE2QxjLdxxGNFwk//D9zvLi18/jSSEZEJIAFJKTVOB
4uz06Uzm0mx+XlWVDenY1oGBWPtbQMhxHEVRATwBtw9inS5CchMAAAAASUVORK5CYIKJUE5HDQoaCgAAAA1JSERSAAAAIAAAACAI
AgAAAPwY7aMAAAmuSURBVHicZZZrcFXVFcfX2nufc+49994kN7khISE3kJuHQQSRZ9CAPBSw4gNHi+AUpFNRxAet1ik+0GK1VXRa
RawWsaNQBV8Eq1JQQN4BLCEoqEAggZB3yOu+ztl7r34IQTquWbNnzfqw9v+/Zn34oVIaAAEAgPoKAJIaBDAQ2A76C2ja0nCmuqGh
oaM7hkBpAV9OTk5WeDhkTQWY5lIANTCQgBx+FqgUXTKdAIgINDKDNUHXK4d2ffjRpnNbvxEnznk7oparOBCYQgYDTsmA+HWj1W3T
8krHzgbfQlcFObiA7CeVvYVSpBQppZUipZQrSRGRXFVZMWDGVA9LzQOzBPwlmFFk9IsY/SIiM8IzI5BRBP7LwCwxM3LnzDS//2oQ
qX+5mqRUSkn1U+heB70mtCYueI/bsGDpc+tfXJMrHVv4XdMgxwUZZcAJTUIirRhIAJO8HnJcrrqNQErXsgUNDz38G52+ghRDVACs
18TFFWlNTPCGliMz7lj43fbKQSJNcqG0Rvc8M1PU5JEJr1cjge3VUmFXNztWa9bUGcImwclxhO7mc278cfXLU0X+h6QsRA3ALn6g
NSHnbS2HJ143t7b6h7AnmFAKlATt4KLbO+ffHD1aY9iWHjwkuXJN6ppP7WGlTooNiLBxpw0CuSCGmGzz3HDtj5+smsLCFagAEQEY
AyAiAq6TtbNvufdk9Q95nmBcStAOeBitXdZ857To7sOeNyr8YwYnmxrFziqrvdlQhJH+bkm+8+aSNgO0dlEp8ITin28vmr/4C9H+
gGYCSAMQKOk6iij27MK5AMblnv4FPDNihCI8ENm2xq790lw0P/Tu8pT84vCESTngieQWh7PC+c//Pli5zutWcToF6/8WAH+hkRnh
oUJPdgSM0hVLgdR6R5GSDjhSE53YvjYAdoHZL8JDETOrAMyipxan03GkKh7dz597NMPOKgBvodGvwEiLLJjX7+AHno5dIl7Ju3cK
OoEL784ET5GZVSAyIyK92J+Vc2pHgaYuVyrGGFLr8iUrXQALgBDBjWNBUfKpOZ2gYO8Rc9T83CUvWbF40psKCMIUyZGDuj/f6924
0/vmxkBNg1Dd+NjtncGQlC4CATNkz/nUZa+fxsRqQsY4ntv11ad7DmULv6s0IhI5eGNZfN93xj3PZMz+U+bRYzB28ojCwki8rcNp
bUsPhcgYkJ/ufrzDrmtioYCqr+fhXOf6UTEdY4yBVsj98r0vM+v++47BHAHuxvc2nUcZZugqACnRly4bmuGpt1KOnxVnzgruh+62
zpeWPW57PC2tLeXlU95du2pG7iN3TEjUNeOh40Jr2HnELB+cWPd5CgAQoDB0vC3lky3HHxq3V7j1m3dUecgirQGBANF1aPN+0Rkz
p45OTh7RGLliVmbu5FisZ8SVQ0anlC1+8MY5I7d4LfZtDZhCJxL08W7fV1X2r6ZE0auUxt6rRMG2VNJD3VtE7amjp5tsEAoApINA
EBmkxg93BubEHcXONRrb91TfMGPc008+fte8eafOtm78aGs6BE3DLR8cjSbRayYPHE9vajN2VBuMExEigNZABn1fa8Ubq3DrmuCk
RUHGATQrylUjSqJeix2rNatP8p52BIlgEzjdYJjZuf0bm5sMw3Q7IZDhLrm9wTbdzw4GNx8IenwqzXaburwMCQARQUqW5u85vD5b
9EQlKLRMysvuNISz+WBGa20UIAE+0xuytVKkkfnSpVaNjU3ADbedgKA7hodqDJ/JjtZZlq0TCWyMWYZNoIGQOIJilHR5LB4TQgAi
WtidHxnjscPfrl976+yZA/Nyd++v2r9tK/iCQATJJHgtxr1pAWfRvB4QsP4/3q0HfXHJFYhkKw65KpGZRtu2+sAmIJRJBB8Ijza4
EBlBv/CojlYyrMwnH5lf9c2uJx99uOKzTVePvmrK1aP3Vn0Xj8d/cf2kdZ9UHP3m5PSpyfKhiUM14q8Pd67e4I3kJ97a4Pvtgs5p
E+IbvvaMLnLOtPPm8/z6axKvvpcaizmhjJAoCA9M99U0xQN7Kvd3dM59Z/Xry1e8MaT0stKc/oNLS2pqz2QU5k8aP1ZrZ+m+xwb2
z+iXqwoT+P5mz5hh7rXDk1NGJv+926pvZpqgsNiZnq0QYdMBq61eDL0ikZpVykIFYwcPjCFZHfXnDEMMyA59uGFj2aihh49Ux6Jd
d915y603TeWMBNMTJ04fN1SurfB4DCgOyzHDnKZ21tjOrhzi+m2aXpbMy9ZK4/lu9vzbqbEeds0wBRkTkGj78iduevSFbCMQG5AX
aWyOxlvasgrytdaFBQP37jtQWlqCiNGenrRgenfrzpofWL+w4kjZId3Szs7Wswllzsk63hPHSFjVNwrbhrpmS/bIHW9j+ayDSOSe
2VdeevPJhBNM8XfOnBgLeI1kIqE0OY6TErATiaTSwBhzHMmNgN8LSQdcBVqDZYLHpLYOtCwwOCUcRIEVX9sdrfYVpXUHP5uDWauE
q0XeiPsW3Dzv5X9krnwmPmtW995t3uKwPtvE4o7HMmQ4GzPSdWU181qm4HHS1Bll2RnKNKC1gymN4SwFSG2dLJ5kw8fF31/n3vmg
5/G5JLIXOQrQlZJxff7w1SXTTg0t9j5yd1tXFxMcGAIRMCRkYFsUT6JtacYwkQQC9FrkSnAlIEOPSQSQSILSaAf0H1eEkm7T/k1z
VMZqpiUq5SoSBq/8+LXxty0Kg5+AExABIgBdwAGiC0xzgUUINAICIAEA6L4+B4gL5NFjFVg85ZBSmQyBAXAO0tVjZv76z088cAKS
hscLhoXCAGGgMJAbwE3kArmJvQUTyE1kBjKBTDBmIjNRWCgYB1AfvNBUMnm1VFkMNAAyAADkjKTrWbzsmUX3/fL7RIuFiIhAFxRe
kEoEdMFSb78PrQA5IyW57NYrnzh92z0rHZrWB2HURy/ImZIy+OrKV+7/w4JjTie6rhCCEC9QH/T++bNgDDgnt8fyUmzNX+rue+w1
h98ryO3DSMQ+Nu2FRiLOReLFD95a+rvl9pn6TPAp01QARBqJqE84IAJD0sRknENClV117rWng8Onv+HQjEun96Kj/r+U0lFEtKv5
8Lgl9xv9w+lgFoBZDL5iSC2C1AikRiBQCJ4i4IVgDrh8sP33Z72yfg7RGUeSks5FaOzNiw56396NuAoMgxPo9e3H/rl566HNe3oO
HxeN542YIzhSwOvmZSZHXQ7TykMTrp1oDrhHQ5lWwFACiL5r63VAl67o0lBEXCGaDAC+BedraDnY3no6GuviXKQEQv5QIYTKAMcT
5EgFHCQg9vHoT+cMAP8DZN4Bz8b+giIAAAAASUVORK5CYIKJUE5HDQoaCgAAAA1JSERSAAAAMAAAADAIAgAAANhgbtAAABKHSURB
VHicjVl3lJRFtv/dqvq+jtOTAzCkmSGjJEVAwWcE17CCz1WBt6Li6lNx113TquvK6prQNYsRVAQ9RlQUVpQooiIgUZJkByYP09PT
/YWq+/7onoSePe+ePn2+r0/1rV/de6vuvb8irQ0yQgAABqj1u00YrEHKCLCGpQ9Ar4Zeg9QmJA/BaYTngBlWEMFchHoiOAxyrJFj
tSohAWEA9kGqs3LuoL/9lbTmDjh+TViDpCHAb1HeQiQX+EfXbtlZ//0OuXVf6GBVqC5uJVxF4LDtF8S8sq7JE8uSJw3ggX2LUDAW
wamedYFQkpgBBgTwqybITNYGCK0YO2InsM9Cse8p90U0PLVp/Z4F/7YXfV2w/WAELRLMkAzBIAYAAxgCSxBUVA8pj08cW3PFubps
8BDEbvUCU6UEjAeSv75yUNpCpgNSdACrAaFBlrMCx/7yzaoNs97M++TrAi8uENTSNkoCBGZGGg6DwEQEYmb4WhiH4MqsfH/yWVW3
TolXDB9nIo+b0EmCNUCdJ23H1NFCaUuKjJuE1Fpbqbtrtj32t+cjL3/cxTgso1pJGAPDGewkQGnNhtMrNAw2IAIRhIDrETfLWK65
berBO6bBKp3pRe6QEjAaJP4DoI7m8UHKuAdVfOqihatvmtX7wIGAyvaEgNYZRwvJguB4QJJgCMRghiEIgsUyyFJmBhMgJVyPOK5G
jWh+5a7Dg0ZPcrNeV1YUxgeJzoBEm8taAbEHaXFynay9eOaTtfe9WAblB0Ls67Z/AASvmeBQuMA/aYBTWqyzwixghKTqerHjgL11
j8UtUsSMlDCaQJyG5cRldhbm3LNr0n+f7OZ8quzCX2CijjEEsA+pTMvXqmrC/84ULyzoaue6DJjWIVKymyQ4NHJY6tpJTcMH+J+v
DVbVCM9H0pP7fhY5ETOwzC/KMRt22m99HnFdYUe5za5SsecSO9bsv+6+fvoAN+fLzpiOC2rWkFInt1hVp117r3xlQXGw0PVNZrcS
IBWcBirr5T5yS8OFp6Y277HnfhD+zWnJ4f2dLiV61brQGX8oYfApQ1I/7LYvOzM5drjzyofRbzcF7RzWGmACIATA7MWtF+7Zfd30
YW7ucmWFwW07n6A1a81aa22069RyZe87Z0Qg+wdLylRBuSwslwXlMr/MLiqDXXHZxBLeI7wt8tmZee89HUOwbO8XAT6KA8sCQ0aU
UrQsVFKGSNlFF5T0G9S9V1nPd56JTb6kBHYfu7hcFlSkP6qwwiosR6T/h8+Ca37r+qy1qzNi0PrkuT5z3YULngCC/QNFZRkoheWy
oDyNZsY1hXwYt96UP2ZM6d03558xtvTsc7se+sq+9KKS7n16/mZCicjvDbvixqsKnY3qwBeBz1+NVK2ynC1q+pQi2BV2STsmq6hc
5pTHSvrs+BTc+JBnWPteGhBpbcDGSCma5xxYe82waX2aU0YoGM4EupTsNogpv42/+XA1e3TlvQXjhqamT473Prd7Q5PMzdX7d9sy
x4SUiYYNNN30uzgbLuumJ1/SZOoEBCiICTcVf74mYsfY1xnfSMlukxo1PLH65Sr0XE/hE8no9C7TIBivXh0deNEN/MkXeXaO72si
AARB0En06eWuf70yKNi4wsoyMLRwTfCTFZE578UQMQGbtSE/QeeMaRk3zJUw54xM9i7U+QUaYLdZWmE+UiuGTutW36xIsmEQCGAl
4dTbj9/2059vOdXLXSZJAyTARkMo59HFS2o+WV5gZ/vabz0EmMFsNJ6Y0RAOmpZmaVkmXkcPvpp9/T/zF60JqyxjKfg+McOKmqWr
Q4Ux/68zGvqW+PlF3rc/BD5aFpGSk8eoa1f/nisbdQJCZnYQGFpDRt373+heuW25dD5hkmAtIJTwqk31yzPnFQMarUcwACngJcQZ
o5PnjUlQirJy/MPVcuyMkrufzq2Ky+q4kkoBAgRLEjfbd12TGFLuDzy/9Ip/5C9YlLVhd2BfpWyICxBaauW0cxM9enlukgQBDCYY
hrS5sUo98XZItDxsDIOE0ID0569Y3fjtxlwVNdoQA0zMzMwAeOLYZFOjePHj6DNvxyb9rXDTtmAgX4cCFpJxp6raSyQMI+W4fkvd
8vXHDh9OPHNjgwFufjJ3/pJQ92KdHdK+z1pzLOxPOi2BJERrEiPAaBIRf+7iktqda5X/HQupYBjN78xdHIFmAWhKOxhE8Bz07u01
HKPXPws/+UG0ql5FwrCz4cadK3533jVXTVm2fPVnX6zYvmNXYXHxxdPHjzhx0NZdi67su2DOX/wjddAGB2uspgSt2RooydUjB7hj
B6eetNgAIBADRMysbK47Enx/GV83ZIGxT1GW3n7swKZ/rytC0GiDtFUIRALw0bvQ/W6b3PJj+OqLmt78MlrToFwHFAgseO2t/QcO
zX7q4Qf+fueuXbuLi4uys7P3V7Y89M3KQ0epf29TFOOssK6slYvWBi8clZzxfN7QLe7EMclAxLi+kAKczsnptUv//VU51121VARd
Bb30u63JmqqQFfVMW+WU9rKi5hZ/b6U8eMi+b052NGKMoL7dmv7051l7Dx6uqTwilNS+37dvH615+o036KPvThxdW1osj9YaIag+
LstL3HdXRT5eE1y+IfT9Lru8WBfE9M81AoLbkqcxQNB8uyOnev/eoqItCu6ab7fb5EEgU1QABIIk9pk27Qk4Hg0akho/OjVumDOw
3DTWOnNWLpz9/IfLV3312tz5q9et/3rpR3c98MSrz7+8YjZKC0VtPRuGpzP1yNhBiac/yj5y1IrniEVrgyGL0WHZ6a2sFJrq7S0/
OWed/J1Cy/Zt+yJMhsEAESAEey7pFlHQxbvodOfMk52ciNl7WL37ZWT9c/a+Qya3cH/B/Y88cN+jMPWTpl675pvvZz08S2X3vvqp
ZEUXJ54QfzivISfipzwyhqNBXRdXFEBzi9x9RMSTgABzWzpPVxAMF9v3ybP8rQqJyoM1IahM6acNdLPoUepOPL2lby9v1yHrkblZ
W3bbSEhIIMCwuLr22AMPPmHl5cJkb97644WTpyMQgqX3Vtp7D9rwMbyieVi519BMtuKXluR/vSmiIkb7VHMMjS2SZDqXHtdK0MFq
G94B5ScTx5qzIJgA7VJ2GONPT5YWOht+tJ99L6YTEkG2QkwhwyA2zAwGqWiWNhpEe/bsg1TStgC2AyyC7KXk6u2RvGgq6VAiZa3c
FqWgMYaU4upjAdcTJAjMTBk0hHSy57omC36d0hqeJhD7HnqU+H17NK3bRu8czoEhBDyoOBx4DolYVmuRwACbdInELAMBANpnpAgG
kAQJrc3uny1t6EiDXRRzm5KWo6XnUEPCEuHWcOZM4dYmrkcwrhLEUjA08vNN2E5VNg6JFWaL2h8kczQWGzLw5HAkzMxLP1+BQICI
jDFCCK21lEIbMBs2FA74QwZ7QRtJF+u22vVNas+RYMoR+2tDIVtrJvJMeU+vIJu/3xY0ggVlvEWETF/IbCsDspQVDEaDGiBHWzu2
Ns586KJ777wlr+fghoP73pj/SvduJZ98uqSgqHjx+29bgR5eQyNCIZ1Miayod6wJwaAVUF4zxp3iLH6x5tBPVl6h+Wp9YML1eY1x
+EZ6KdlsSbgMR/xtWjwvpi/8QyhYpFPNApJhAIcQZigGVF7Mg8oVCBcV56ZgyHGZgoFFny8DUNq1uP+IERecd851f7ozJzv7ixWr
7/7HA0s/mDfvzRdLi3Ofee7RlZ++/eYbs3OiYdYaHp0yyD2wx+pxVsnt/8oaf0pq4oTkO4/FV79WN+mclqhtPnqubs1b1WeOcr78
Pnj79Y3LXq3+7NnqniXu7LvqP5tb9d4jtcYHmHsUubDLBKJ9+/dogS8Aw4Hg1u07U6nU6JOH/+uh+xYvXfbtug3XXPX7Ewb0feBv
d6xY9dWyZSubEqmWROLL5aumXHbJqFEncTIpbKro5pd01W89Xn/79OaH5kbq6sSOvSrRQjMubX7q9sYu+fqR18NdCvS3W5VnePEy
+/QhzuXnJqaOb6mup6fnRZgB2wzoZSAHKwRHDu+7BILZsGVbybqGFV+tvee2P+bn5fYfMXbwoIFa+3Pnv1NbUzNl8mUbNm4OR8In
Dh6wcdOWVCq1eet2nWyAFMP6+Z+utEcOdfbtV3+fHf3y5cal66zsCG/dJc86yb16Zmz5RvvIEXnaEOeckd7qzVZTi2BQfRNNuycX
SUVRRHK8E/oEIEYKqLNGn2AFsn1PkxAE31++em337qUvzHnj0M6NF59/bnVN7YUTzjl97Jj6+oaRI4aeP+Hsbl26lHbtkkwmh53Q
//oZfz7z3MGD+jlPzMu69v7s/xrpXXCGM3aEkxXgPj399T9aX2+xX3vk2I4P65paRHmpGdjP61poAOpR7CeSRJ4M5jMnxUl9G0t6
lml5AnleSlUOHTu1es36AitLe0m3W7eScaOHLfliZbyxYfjwYbGsyPfrf7j6yinBYOClOfNIiKumXlZVXXPw0M/hUKCivOyHH9YW
RTat2BhubOLJ56XWbFD9epkBvf39R+U3m1Rzkq66OHn4iKyqF5t2qasnJo81yf2V0vFISlq1LmSF4dZb/7pj9y133uBGnyNHs528
7flZj934YH8719FGaMdFvBkUhaXgJgANCoIbAQZyAABNgAAswAAOEAbCIIYAdFtGaGvdOxzHHVgXgBAgESX2KRTkHfP3dz9tpW+P
I9+w8Lc1bBg64IqutQ1KKCaNW6c2nzy4hT1IKYjg+8a2BEDMGoBhqQ1LATALScYYScbTxIyADceFYbItBpBuqJnh+VAZzoOJyEis
2xx4fH4WS+EdU1MnHpn3dIWXv14KEmR8XwzK63f+jImVJmn5LeKy8YkH7605dYCrmcq7eSP7p4RAKKDjCVOQzbEoD+2bmnRhQgiT
G9ONcQ4HOeXL/GzkxbiqTpYWmdwYlxaZLvlc06DyYtynu8nOwol9/GiYC3IoYNOYAd6DMxsun5D0j5GdxbddnuCsP5FM19QgIWBC
f795MvcqS1KKfA/wEQqYWNgY5vpmWZhj8rJ0bsyQYFvx0ToBB3lRHQ7wyAFuRTd/1EAnK6RjYe7dVXcpMMP7emxYSe7VxbMt5MX0
kAovGuKcKMciJieitQEMtAZ7atr5R08cPci3Jgs2IJnuy7QmZTXf8N6c2Zfe2U9FnOt+23zq8JTKeJyUZEEQxEQQBN/A9ykYYDAL
kSFfmAnEliLHAzMpwQxWCsaQ52fSoBSsNQikJVZ9F3j6zay8At48/2DRiEUmdL4wHkiR1jodd9pvso6eOPUv8fkLixDw4aRLzF/S
aukYbc2RneK37S3dWHCH8W0JtXWsZPjqrVk/XT7tCi+2QCJNF2XYD4ANS4nEl4kfzx51TY+d++xAVGuf0DEdM7djyHQynWhJPg4B
d3omai8XLIuTterG/6l69v5cr2CjtHPBAEQbx8hpOtEIpZof3bH6jlOvLa+PsxWC1u162iduN88vhLmVUQMzZ/rfjlgBy2K3Vo4/
M/7pMw3cfSWFx1CGTQMyBF5mCVKw64Vv7z/muo8f+ykalF6KlOL2RVJ7dQeiTsZpkw4/E7URie3DLQtunRxzSsu7j9ZQt3kUHkMZ
fijDJXRk+QiwJPle9IVTx09Z8tTu/Ci5zUJZmWaWWoOCWruXdo/8R0k3nURQCm6NPGts8+LnjmZVvGyil1OGlG23n2jV36ZYSKHd
2JunTrh25Ut7BvT2nDpLSgjRafZMY0tE/x9EgFIwGl69uubyms+erY9VzPOj00U7m95mkbag7kgzggHWLKzEPxt23vPHWTnzPimG
pQNhow2z6Rgi1DE4flWkYMPQx0ROvnl0xv5rf9/d5M0z4dMF+4A8Dk06qI/jqdH6bAyUSi5Bw43vL9x770ul23dGYftWyJCA0WCT
iV8G0BkWASRYELk+0ExQuPTs2gdnNFWcdIkXflbYJWS8zrZptz51uOv4hbDPwmKvQaVmtux/+bWFyRcXdtm8Mws+ENDCNkowER23
6bSB9gFHwBN2tvebUXU3Xx4/44z+yLvPC1wmRZqh7uhoOu6uow1QB+ax7RfWEEozlLuN3Ce9w+8v/6bhg+WB5Rtz91SGTYtqTe9t
ChiWzspxh5bHJ4w6dvEZGDj0BORe56uroUKtHL7oHB6djPSrdx3Huc+AmYUyDOUfJv0RWha5Rzfu2Ve7Y5/eVylrm1SLI5TinLDf
tUCXd+N+ZaEuPXojbxwCE31xJkslGWCvw4VQG5SOk7bHUBvAzuVLJzEAMykDwMDiIzCbYDZD74VXBW4BLKg8yG6Q/SCGaDHIkE0E
wQD8Dgde5yO2kwkIwP8B6F7cjtpjiMYAAAAASUVORK5CYII='
printf '%s' "$FAVICON_B64" | tr -d '\n' | base64 -d > "$REMOTE_DIR/favicon.ico" 2>/dev/null || echo "WARNING favicon write failed"
cp "$REMOTE_DIR/favicon.ico" "$VR_DIR/favicon.ico" 2>/dev/null || true

echo "VisaRadar clean-URL shims and sitemap written"
exit 0
