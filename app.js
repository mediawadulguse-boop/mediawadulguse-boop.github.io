'use strict';
const APP_VERSION='1.36.4';
const APP_BUILD='2026-12-20.pillars.1';
const ULTRA_FAST_MODE=true;
const APP_LOGO_DATA='data:image/webp;base64,UklGRug+AABXRUJQVlA4INw+AAAQqgCdASoAAQABPj0ai0MiIaEWy0W4IAPEtjdwuUhurQ/wHWjZN8h+ZnsgVZ+1f2r9Rf3X9vvk91t9Y+YRz7/t/8h+8n+c+Y/+V/6H+F/wHwX/PX/f/uf7//QH+q3+5/t3+d9rD9hvdp+4v5M/AX+lf3T/yf5n9//mf/1H7ce6j/R/7P2Av7F/fv+j2Dn7iewX+z3po/uB8If9Z/237a/8X5H/6H/hP/V+f/yAf+P2yP4B//+Ju/qXoK75vsv5b/2b05/Fvon7V/dv2d/tvuMf1vju6r/5XoZ/GPtV+O/rn7h/4D9wPnL/TfbT6R/F7/A/Lr4BfxP+R/3b+5/td/bv3b+lz637QPK/2X/hf671CPcX6b/j/75/k/99/ePTK/vPRn7H/7T7jvsC/WL/H/3f96/7xzn3k3sBfyv+sf7H/A/4D9mfpm/of+1/kv9b+3nt3/O/8H/0/8p/qvkM/l39S/2H9v/zv/0/0P/////3l///3nftd/9vdk/cj/4NughCEIQhCEIQhCEIETF//9iYM622FnOhCSCg9EXNpGf4iuFRxFGTczOD+1+FIprPkeNde3SPfbhtsqS+2g+hPwl9r2/+ZV//p8MFHW4Q1IqepC/Z2X/V//Btz4k3m7qx1B0V7+8Gl/luneD8QW/cuvcMY5mJO8Id5MjmHHTwKq2S+H4+W/vB7La7KqN4fcCt2hVJyaQcm0RH7lgpTtCrIP9f7ON8z6BqHw//J41Qrdz8KX3L/FIGvOGWTymdjiZH9wModENT2Ty7/RrTD37p0MA2dynKbS/ZipWDrmc7wLZvhSxh20DjR5M1fJsm/Q7BpL7UAiJe1Bw06yZMN2C+f/4jemv/A1AczMphocwYYioFq/EXUlQbhKVikCoYuULvkjL3FenQjM+jFLUGTXkSCoFcR1VLHfRQgq+pVFjaQJ/7GmYpeGyijSHTTSvrM1QVf90LBz49qXg8chQpOdzLU1QxTGGUBH7YQ7q15ADJLyI2El/reMAkEXUMpuIn819FbdwR7XXSX30eAxSfr2NSLMoFPu8BnR/dCv59w8gicmImJVg0dJfskOaeRl52HaOfJjhDfdNT5Y7+PB3QpWiypYSUGz/HN0gygij8EACyNzv44GUMRTzPYf7u6c/J2r7ysOH6IPviABWbihGecvB3JgMVI9xBOgyd9b9gv1vn0XjfNdGVfunX+coE5sDhN/0vrPmnKkI8UhWFT5eVTK2YoS+vB3Pgb3+InO48rK48KCPi7SQTJL0aEFDt3E2XXDhEH3y99r47U0vHYamkI/FTKzRvBbe/EVHvuO7SSFyKDaByAv/TS8X51BbiH81337kcznfPJyf+9vWUevLenI+YE6I3kyuQl3kmMlqZVIff7W2sEZptCViukiJipKH6HAvtYxnGa9PTBbcxE3cbfp3xze9DDs7suDT+tmW1lVt6rcereOHRrZaeLaDPtIC/AtfFHY3bMmYPz/1iv1ZpUCuIGAfc/lX0779HgfykIl/yGIMbH2+1VNR82+7gxn0UJThINCXYwBkatm43ENE+80RsYDBqyJzqmpr+iE94HxV0ax3L9ozwD8XAXJs9ui9IwLc6AVfIP/TFUROGNnF2YvPbxIFSpth9ufQ1nlod/bfjNrpezwFImzvSVv/c6m1Azk66TmKA8J/5OENPZ66C1544WCbgAgn049Uip7rnjDLfrlwkOeIcXlZnlXFtXV4XFmrBo9om0Amc0/P1HO4fkbYp17caaXOC/1Qi5WFmWDz/E3OsIPyuls/BRnbxNGn0ncWwB/+PMIOsAQmZH16busIQhCEIQhCoRRl9mDQAAP7/2qYAAAfSO7/Pcktzto3QaJaYFIl1mNbMgoMhq43w/NXC0+ikjHFEB0RVOztG+Bqg+gRwEoccTCzxeFrGY61LVvLkM7ow51WPmZNBjNTp3pSzZoCJDPwlSm7w4Xe45mzKgvPqZNbSw1i0WZElGXRTyvjgy+NQe+7cb+Lp0u9bgkIieBTqGre2Dt9RzrrB9zcWAgw1ZmszgZq5sc/XBry/oECBz8ll/d1Z2zN8soKI/l5mAH8i91Xt1W4/9VyP1w9qEuNGK86pWtk3KAnJr6bqJgkN5czcCau8VoZw99KwlBklJeiqHsEs+dkYdgbIi1KvvOs/47kqtGi2ZJNSptbK4Fn/EPYa3n+FwQO/xHjl9yCdRvM1KXGb7ntcydPARsY6FpoiEaVdZQOgQ/BzVA6qN+lw8IXqI1prx+UElAwcsTyBLWRaWFvn4pKJJGefT++ZKc0D1k6JK963OJg7eVT7ETwfbq9iqRRRMt5Ep6aTZUfnhK5krUh4rUmVH+dYaBnirwnj+3RPbkWauqrv1Anpke3hi5EeiWUGq5/fnhxbPBpERy3rZwcR/E7UqlSK9srGtZPy185Jt9Tiu4u47CehIm1XSl9ihj2aoFqGrfEhqnHae90wTPUscGdDTdr8SImv620MGy6O1UYrBWPNFCeQnrgoBoPdhBRGMJmkZfLB6BoeladjE7go2A9IpLQGzWX/nCBUm3jloUI0TS+fxX6sqNhgfwwVPAMYfQDT5ZCH/Gsh3L206p2qm4y3yuBacBCv5KRwijwgXrkLBo2QDPncCci2IwivD1nySrXsii8xkvPqr0QWG57hk2CPp6TyVJ9lKYtE8m55sBpnterIaQ5RzV7jg+KtiBuF5ytjqr4K92UVbmsYWRwwz3w2CQD2k7PdhUqKDzUaCxWFVprrGU06HJoGKnFKfNFSIiCj/vpGjpHYjDzwubNbK/WdD7b52OO+TU7vSUjnCVrdAaH+h2oq4AWe2OdqAvEB58OzzkT025oh6FB3CLS7dLtNDjQeolScYUGbgnskhxx53d0TpRej/s9iraliZyPvZoZruxzoKk8NdS3cGMtOza87Na/m/xVT1cO9Zgw2CVp3DPYqbTLl1hLo+L495/E1GNPG3Nj9mJBvBuhUAnZXIogIiv1CUWl12piF5vQbWzXdkxFAeLknQ/dHm9lR7BovKBNjWbQntQm2+dSXrpia+sUNJSaUgSuoHN4fsVqPxBGvHIF0i3PBrsC76GVYhnF7l/FhGWIttr3Q6BoaYtLxyxdEcotjAlu4iXt5rog3KpxKnAHc/OkzEOd0S+I/8gnKOtPU6KQnCcrQ9rgJQvqjo+Yr7Ob7gksjt/q1S17pPJ9lFIZBuYo78ForO+/OVqkNv1TuNjyBHm5BLyKrT79gKZAEpPefU1S26IHxx/BOLBloRbBEG6kwa+BTyB42MrST1BlDPCjn2iJaTU2X4iqSRobfPaHFIMXcwnEBB/OCck0gnV1brhguklNSX2JV1Am4lPa319ElqjbAVz14bu1JB9QI00EC5l0/8dQh4Nz5I0rt5w5weSqda8LZnQ/7V9QfGeNE6rSVNbnUGAN4lcdlCmRmUpK0izlAIF0sIWZ4EjnoOQZfemJl9PsRLOfACHkbHZKb8SDOUqFz5j4lz8wrGymCJUJ5oHtY+I3f6CG0/VugkBu+5FwuYTz06YjXerbQuq7Yb4rY9wDKY5nxBcut2QCzUaZ9Nj66IkjPs32+Bzxc16AtQx2yt9xneZty1WB3DcnQLedbPI1p2k2GnCOdNm7UonrKTZYDv/IBjSdOvFCs0FGYUzkwW6MOjVbnkqWRiMynGYZScZNOowEwa7Tu0A9TLZ+T628t7cbqp6/zHx0ThmcHb3Hdt1BSwd/1f/BNeIbkEURlcUcrM2Qf82Z7UkqIHQDfR3aW9iCbJ75FDkctDwc/Z9kSbA6sxZfM/QZ6hVBWexPU1Yw6Otxpd5vo1zHkB9m8sMZUw3R13uWJ00impFnTB+namRLk6LncJpg/kfJ1Q8pkZT/8+bX4ZJvlsN3d9ytyHo1SkDCRFDbcFP1CNY+1NprO7gOV+gnYua3b3tyl0aDQZKBkN69LNsnFX5Rt3PwYPGc5cza91CnchpCAHwCL6d+YRzSKWN8rFeslva7/xUw4QwSQ9f8ntE7UHJH/1m12S3bRUdG/VDGfGFcd4v7Zm+qPjhHBy687lZG2+sz3W1+CnDzvOfMI/9qJ2Wvu3YGWB3UTZWjq+g6NXqA7+BjhZxD1qv4UpzbHxZCrAa2XyJWC8Ctm+48wGk2awOVIoOFp9fJ2CUe5LvxOl68+5K+wDyOhaWuLkFs/DO9DzRZ0Z9eExnuNxbJQ0/5Rt5A6kDV61FqrF2DdIpe31+wob2nB+FIOIUJtqfYIWvsvTZJdR/wdPDfiAVvf5Tbxwiji+2OtFSd1s4br4tz7pKfRLg3QPaehbxhBxYR2hLM+Apkima4YRE0DtHyN27aUUYQ3i1lHLxfseUu5qb9YgUwf9K/AiGSa2X6Gl13Bh3rWhLwSfhSAGLlymXg5AUjxQTt2Avl5WF28Auu+QDvCldjeCy4mSA7pxPReXoMLCljVWI8+Zy863tM/8yHYK6Q3pKd3IaAdrVU7ib1I8R8mc5ANQzdKxogfZ6LUvr8mwjPKelq4ee192c3jJ7Bwngff4iGIPEY66ZWoF0C603tIG7On6IheZnJsXz80TVHEhzqTDBc8iKOJVYNSQkMfhB7k7R8O+5k9aYdxUYldjMFxaG44iOlH9Jmk8yRdDF1H4Q+95W3qr/9q1rXzgpF/TS+ymy0cyZmFuI4jq2tJXHPdVe2Fr8f2tlBzBX7RkEcDXU66eAdZom6fyK5eYHAmuupvvrDMDdFys502kMJBRb1Qmzdi24gwREBC5fvUv3C7QgqdnGPQV//beaAu2R4bfofYF9tpWF+LjwimerwUVb9ai3/GzP6g0KU1iQxbhogkMZrxE5xF2XOaOVJc0Bja6voq8lzr6NT1uuI4x4LNCBMG4zuMX6pur+WXWBAudwkA2mhKLkdwOcW9+EH3IuE566YKrTHWOwULwrFd/1uZ0o6PDMyqE6F8CvwKn4492gjUDcyeV5D6VCqfpO3VFz+YjjkGQnFTqffRfRNv2Ie+MbQnyX/7zls5zsWY8Y69zNxDuztC/TE1IMVgiC8s6rSVydC50CGa2WungU+2cb6iloipLVA7u6ocseVGLZQ7D6M65fQF/+N251YTpnt0ZlIBNHKzxFRJzKY7vjk8Cnz3sx8xcRNa7ggWCTEhG68DSJKv311XIZe1r2nGrNJzQLresP9RTIQXAr9s8W4IA7Q+7XUIkq7IdEGCdL+h4/a54SZvxbNVXSNMEPqmAL//AWboWWWXUmoXZt0ygNUspDCDhr2KNnTe33W2UiDLq8FzL+rH4StvB/GNF34MshKNcDMC7p1LYOI8cER1pUvC/g5ZzL0IFWPYJpiHt9zj0kNF0EKHcOIT7ZSdRFHH9qaMf15RBuFTMvGuqr6i1hdgWEUWj7hvGdFyohzAQPYJ4t5QGf/Pb6ildZOy1+l292pPtdGi48iG0/qyUdQWZDxcRVxGCt6EjtMKIgMyEMx/QtBJrpkBDPR9gunKOFo3oxiNP+yRLrPzmxje7JOVQzTRFNvigYTcnNJuUcnh31Ii+ozjZ8e6Md3i6Vajp0/1dF6OXcRtOr+csY+cNA+I9hZjBRbZVdNYkfzHTxRY6xpjHegDa/5M88zmAqkX728ELq216e0fb8698OJ1Lu8eD+i6VfM3RAb1tVmNR3b0bwDNAMDEC8rdF/7RCqUYyJ7icPJrWP521rcX7yh1xhh+vJdJZEID0Z3v3ZSUFolYqALnfc7U7FFnpbrLYCZetEEJlqeUdvdMMXb9VgDf48DTue94KtV1e5pcYqMak2BLEQzZ+vBwX1sAWagKdZ2Hu3ecZ0R1f5UIuIepUe15xZUura2mO9e7zLkObXXUv3bVly2ZcR+hu6FKSYbhJQJhgTVqH5xlZpq+RCbKNcQtdHUuLA+9DD0cxhW5nycFKqGnS+J0kpWClvAoZkJ7H8tX410hzTXQ+j1ProVxEJsLZnADeEXT8lgYJWzkC8j7TfvRB3ezc+TiLQL+d1C/LDeYx4H2Yi+053BOcwecWU62NslTcjZITSg9EQmBF5HF3f4FXivJVD0uG0Zo+B7wt1chUusdIw1KJBu0Gq0FrNP7+oCZJtb2uyyow6UvEUHb3eJ5gGgcyTKCZQ80/9N9R0t57W2sh1IYFvjkux369rG+z8QTsr3KuJKSvgJVTLNWLYHw2dVbz3So5VGvFV2OigdOeTdYIpOXtyzHsD99LS/4FMOFcnOsxfmxr6T3SNEDVhvFo7OOBc0e4kUyk9Tev/MMq7wGpOjXLdYjjQZT+OpsbICUk/OQlJFEgsQmjHC1dEz1oTFN3WAGL898mLQkGIP9/cCHVB9xKLyI8GmMuSJX36KRBVblZi6wbDmoFQZfguughob/YkKadHwcGcL/f8cLadJj/a+drpcJ39eJf9MDbQNZboHKlL7WediZo22Il0XfMmW1QTBXa5jpzzZleoN8k+5oFFVfi3SjWWSDEaXT6mFU8YVauGlkBAdKXjbEaR2vU7ZV3UB3bGO1QmTzCC4XXRmf39k3o/v39krYVeDOkNyYcRag1tsHu/pDCb7E5gsvrllxXSnqtHttziD7fV5PBR0JVfzF6FODCeoUsMN1dNOg5vkPhirQypHEv5+5Vi3h7HEs7W0p016q8KFF7d2tVD2f9zj8aZpNcrq/QF5c7aI+U3i1itl7uFCLwbSp+X5VnXY5A5AOR47iM4vEo9GBJzsKP33kW+1cuXBLS56Mej6vql+1h/E8TWRyu15WWjHmDfXWgwOJh7hP8s+8Q7r/5FVfvn/P/Ip7e3PPklUZx4JdbLjzk8gOXeAAKyLaRZ4pYEqfDuQgnFsX0E263hHkL9QmYRPtOKgJJ4Oeumo35c/rCSlpgViDtW0Fw6L052zNcUSu1lAIqit5i2S7UIgSB/F3M+hSW08JoBsXW64vT2m/A80HixGlifAWr1P3ypmOlP3SK9GXcdFu8n9Sd2I6NjUBPlmQ8N9rh1vqp9IjtbGe4HRy3TOfbsOCWwSEsSyLqQ+PMwZJBCa1bEYdBi8+173ZXYqQ7E0NSEv7jIl87NO68aDYcTGGlSto2hT7Gy0sd7LfN+nnzkozldmI/NTVVf/+3r76q2bwX5ZDK5KKvSw44yZzeq7D/zOusb1LHN56wOom13eGSVGP0Rc4n+D2Wk/0Oo04p+iOHwHKKKCJ9a7vbuJx7ymG3GdMIJKBwP1UOcG1BDJ8jVri0a2l7r+N0Nlx90Vxjirk3foVxSqMOy77uNpCtRQ8Izg87IYQbYtQjowlJIEnI+QCCdIYslL5SqFHbhaI5QSYCUwrdQZMLr3QNmWqQCbx1xiTd+KvBepwvscAkIIDI4B/QRi/cbzjzsIsHSl4f7Yot8CffEPfvCupG8/cXCE6tVXcRv0g/967KnkqHLBrCQ+2hvjnF+x92WC09KHiKknRZdhckz0atNg2A0y0BvuYo/wIjb6edmwrMxZ/R6BfnrL+IqrtytII11ik+07B0JmD3G4WgjDhNtmAAmO4oCSBKlIx1fgi05E2kcKornamvKGT65aWDAmQtFIE7Gp51J3Az26x1eyRRWdVEYTgh5pRsgKgTbE4jqeaqvovGq3Cr3dNPuPJ76Dy6bdXAohmAkS92X1R+QanO0W7ZsjC043FetBfmzCkSzYk2e8AcbDfAlJmPG2uL797y++Y0iZx1XPv4xW9RQdC++/ib+gty28rElYl+HUUcWN2rIMjtDHV7kdY0gKNpF5msxH9jG/R8FwWMYLX8aGPA3wyV4ugkucjYhkaQaOgsFZ3JVG8dAl5wFXNbEwZEhLtR31Nl/eT3SfEvDXoYEL9ovMEEDL0BQDTGOScTVz+SX1Q8GnnkoUP8MyiPQ2vpQjApb4wviviFErvvYt5XcbgogIA1DLoplcKa4qnp6jNPQyYKjP01dIHpmZFiRofNrI2+M2YoX7MGWoPGXRJ7P6sttag7Cnnpb0/IHzCvQkiXEz2Umez0jHDbnckAu7VExRzFqD7YW5leD1peVe8nua7934lV1cHWtEJ274AYAQJIrebDdO6S4W6++cNENCBNrXv8k9xfizQgAwlkZNCSAu0FkfZrEQtlRhCr374R7LazV+hhA2UxfWpObw6I/qocyxk1QnXUCWfuPTvJo3g05HM8i7NDdisfWXLWFVww7Yl0VjBvCTaKss2K4eVyudzKkSDS9f9IkfX+l57DAsNhU74hsCxqxAerXitVNOW9ntXi75Ul3wVXiHccB16wbUEpc9AqFELb5FLdnj2rFM1phqrOAlHQvR16Gljd5wH0WZVRAY9x4tzyNhSxCcNXGr4qOgZtULfhSO/8BoZWOkRDeRPbXlYQxeppiqLakvlX+uuKhxthvm3lm8IAsjflRFFXaMrQS0Ss31D6YI70nHeclSxiACxolZPo4U+30oievnRlN/9j5fx2iKyycI84Uy5v5iADcVpzJ40+ET+Il++I7GR5sR4dNipzSLRjTqoEc+jSwCxb+xgjcyzXSpy10qrlrXiEufMrkw9EKhx618/E1eVxkKeA6xsyV0cs/+R69YSX7wi8gkU1XOwlJzO8nQI9zTTrSgPdeK/SeyQanxlF+4SdCTCXkvlmFhRLRyEhs1uhUa+5ZzppbrWkT8/BnlnptcClRzfOgFbgdq4VZfcf+5GMvqCk27SnjdrnFJVhdQo/DzZp1YfEgWr+jo1q+BsQlP/Ui1RlbtJgHHL+/+hfh9hHYbq5J36gl7NHDhuLhTJ3CE9Fag1LGmHVOTNzKsKPaukKJqpANNIsNAvvnFLdljRfOH5IYA74AdXpRJpsbbw3Zgb0pkJOTgD4GBWJTP/eLe1s4m2ZWmH7Z/tCXnscQ7gFD/F3fllj1OLsS+iUqmsWU9bkJo2CAhXDk9YWVaUAro0TO9FSr5IhTd5iz2yaNzS5/d9zKVTska6z4JaXI3g1EfggBH9PflO7sE4xccEYWv+FQkJScnsIT1QJvAzEJNYjEFgXZAh3MdSYfiC/X/wSO0vqZWRCb29Z4Yhuc2P3iFnzc75hfqtYs45qHa2ABNjcAXBVghTFQYcwR0lC6cUqDB/JULNiLLaITHLExsXy/cFdoBEQQrG1huMWNLRaJsc+P6xc2EaViQMbxMBoxcqs/7X0JAwGaO5XYy5huR82WaVemoq9e9KtvKiSpTXTdEQAC0WY1Hdv+9aTAjjgvb0ApxSizFVOkjVTKTKcyu0qKf+x3C4QeMyOSzioYXVyG53ROd7/j6yiAE+X5P1gAzQn5F6kow3fFppIpE7usJSiSG5xYNzElUI7jiKl9en7hKu0xXiQwGduQbXfl+2k0oJx16QZYZlT+X4spx3FLiLS9Tbdov+hZaLtV3u/viNaRGGhTHimZ4zkA2rKA8VBrxNsveIke10bvu8xRV89ZRyhWokanaUmMrkYFs0USfU1AmKYo9yGkkeFY8fO5f8oCBb0a05ZnSIDpj/jbA6vdZFKg8t/miyu/rSsUe5swGCKi8bbS+jqc1gAZOqXBIWgeebuA7DvjCron1I+GaFcWEDVTvEyNyQhtI3GLC+XgPGdvBlsTzSc3YV2CRhEjlcSSXno8N5FpMTpAuzi1tT57OK84hN2uIUuYHx0uE3htE/8r+f3BUQJRctKzerRyEQe4JKwXsL8TkZXvS/AcT4DL0s2FtZ1GVouItO49z0a897xZ82V1+/iYcDURsYuYnZn005YEMdsj0CZUoXCljzxEQKZ7FiBqfNFEHjcnpBgS8zVQBCwVmV6o4CAG/YuaEjMYBEQygary6OnCMGs6Xwha9EDHirfJfv2mxf69HMlX6lz+TyFuVQmlQeNAVLNTN+A7jTR23PHA2Ak/vLhbd2LnzKPhbXQ9vjZDvxaGImfedPWGl6Qi2iC/kKCImwYjkTShBGQ4oM7os8Xo8WuPRLIN5kcsGTCznT/zyEfVUG+CWWAlLk2JXm/M5b6FRwBOQfbd+9pTz9xQ7d/arIRhuRLfUbJmccy51l4NS5nMm2ByAwDVsxAf1RwjD4x2nVzTW8dpSOxhsCdyoLkk15Hi22yIyprU3gH+MEW3zXf3nN/BLgzKCf6EHI7PJ69smNLYY343bviruY+Uaqfnn2wObE7VSKzuiqX/p8QOy2TJdZ/bACWk+zBYPIVYnWhtsV0sbUV6zNqreANsp9KZwjL/CtP44ByxrSLV4zMBjfwvT6y2DlxwCYHXf8Q/OKQ0mH1iR5tBLaWGsWizon/rGSd+Uk8ag1pA3CuGRMq8ZOxnaxbJXw3k0zKye+L//ob5IFJbzOzriSQT09/3p8sFHJN6nYZ8AsjaHf4CDg6ylnWESO8U+EKVbVZ51m5VaswAbsVC8ERNk9v5a+h9bV3V4CR+GCXpO26+7bKT512fWX8FPZnEkQJQ4MVX23Ut6cWBm8X7WtDHAOdGfL538SQ/SVAhwEuyMuWSu5Hk5IvaCL7xQzXuxTC1CJepQXHzCt2y437GWdUB/g8z1Oj3g7UhdkQJ4LjwjPU7uRJeOYDdYkB8vXAqHq6r0KbHBrhSwP8MNfw8b8UlgqEbuh6gYoQXzlQrrCbXpzUEcp7oNEqs/WUo94IOy3IMxvi+thHl8zfGFB3jPhT3Pnbjg1fG9hLa5PfjBkdGv++sCpyx7htFj4m5n7earXkmTkmec3Ua/fy/+c+xNfS07Nzw8669VSw0ne/eoIcnaeRfbAcKJpmbckn21+bTHqMbOjhfhHjOyH1Vopm41QJgIZdZu7f+1562ARhsPAxsEfToPhZxgBhEeZG7LWxYC8HvPuYnSOAmgHWfOBEct0ycIE9mdhEGfLeaYRmax00s545R5Qw3UBModRSHMYsRO02YT9tbkNjRW6n8LCbOrcKga7iI9ok7xkLXqUeFnnaeS4guShlj4bBhQ1MwIOxnjpTCsrXZzFKhORuXoE8rdqp106SZcPwmSgbl68HS/1k1K/Lz/0ZCI44I6pvwFBzBUohzwyQvAyC9ynsb48NsF65/Ippd2eI8ZOZ3ax26VWo8Nvd8n62hSnMBZmYqZWIPtZb1++CJ+LJjQldoNWYK+9E9B4YgZSnWtQbMA5BVJwdIvs7UGARR1nUsWmJJw0z/3cpTljXaRyiPOywqSknOOCNQchwHh8Uv7hip9I61WaHS54NovTtgkP9vaEB405zWiBGL6j2adytqeXofh1aRHRqYMEyMoibC1baqy2XgB88+G4iVQ87QFNZLWi/8vIl/tcWW6p0B3jY26BSpzWdYkcyqMnmZa5vZxACra9cK/O+KBVvh/tEvFvrpqf8rXfu9hJf60vr2lj8mNefEWppRH1FeJ0nrkVSLn0BZXV117ZMEt0QW+SW2m3Oz1abyWH87VW0E/VxUpRDv9vTgIaogyQKnR7OsZuVvZl6lKJlfBGMKw93PethRUT91En2kNAwjzRsiqpkGAkGNHtMazDHF4WpVio8Kd6Svtu24k3nsy9gDjoxF8z+YXM8Qpa8udD5ZSZHv2WA5tdrgLVFZ1T4gxUf68mHfskpAhimHIKXqlFkZlWkoGng05MKDnmOlWq0S8hDz7qChwBKfwH4VMbb6tQXPZG3z4PJQls/+NveBNEV40Nt+aFxXYS78PlSJUzmD+fhxwJLbRISYlr7HFvWXnp+1XxpiQ+eTVFL/uOaoio1m5WF9+2RGk4Bv2XakMvFi2Qjqaj6ABs4kCXTlk8eA0M7kuyp8WICjdauR4puO1PEy8cN/EdxGnIGKKH5QkNOAaxBgiK8Jfk2BAG8dY+j0qLRhS2lbppI9vUg/hpdm5UqXbVpklXR074nrW2kWVdcysQJsAcjUBULGZZFyoK1Buv7SLktaHPgN/smZXBnzhc1f8IS8vGi2GNRItbhfjexWq6hr3V4sTDaCLLFonP/WqrLMkL8dsLjimyanTdAGHB9NbaMjic41A9OgPDVwtee6+ShVid07BbgX+I+q2PCToCXIFhqbuOg+Ye85/Pl0nzQA5uKwwlGTxC531Z+mXXhhKkyuHWqSGKbj2O+HEOLXdOkdScgt7QkBUu41xzHvmO6v39TgqbzB+gMUn3MlpgivtS/1D1rm6OCm2SwqoDyv59AGNC0UrKFQlGj2XaCYNburHnUBfux0dZGAh+4L/KuAl89kSxgwuVb1FZ4hcqEC/wII0j9TXJjgKN2qnYqUfFMWymsFtoGkJuYDS5WVGaIhqlU9SROaz7C7dkjKZ1NPvB1kI25uR5e8dT7AytqO9aHb8eG2CzW7Ot/leMls60ezYQTxTGA0G57tdt2FFAAa22ZSNKhKRQImNedY3fxAASZSArv/aGE+SOPhf2NrP3Zqny31KGkwjDcKuwqJm0E30BcFfbR7qU8Bz7w+Kg1u8vaCund7yeWmbmtr7YQ1hJwwn3vfJR+zinpZZPvfOHmviDqbcR2Kn+6cGZWVrnUeUP21SV3azpavHV5shGAqW6866lgXnz46rS35x//H/5ZB9Ys6kRVxDUaUupXxdu6921WszD+wj3+MjBL8Wc/XeenWJpoF/msPVT2emBwqNUh6dESZZO+vTCOWr/5bQSPHyXsd54gbNEAvFQlFPksTacNrQ4arBeuKGhFL5mDBr5L4PtxF2ZCqwUoPQMmitw2NbY1LBG/QekkIqRIZev4FVH9q7pTN60psyFuCd0efQlQ1Evkp0gSAzuKY8OhwfVkxnXGxEoqwBq3RmZjDKn3V2koR1RxNmamPtmFW44mTbAkW94q3Lo1H2JxhPPehq+v7FgYhlBCxNvXXnfEJB8iamHpfGQ/XdAndUvvytEU+SWsvH/MIZr8uSKxckA+778WD8d2E1mCggBRHOWrlz8NxOXHgSVldAdT1zb82F/J5UmGhmzH3m0BzpyTeIEC1ofnm1e0pBOsmW9xfw6CO4XMRggXDX1/68s0I5fNcild+gVT0JDw3NC+y8jr5Bi5rP2y45S38NYVnVL0xlfxeDM+stf5XyEBjdBJgy9anqaCvlWBDBnG8yCreyhedjs9O0bqjfaf3Fpr85sVxO9tdgrcsq1DSW78RZlo6LUDnwhM9YVITpLF4rh3uC7LHEFr+jk1C9JteQL18Wb7moprRrWX8feCHxxJKz5Rmg6U+Zz7Fo8RmdpBC5vR062xKusVMtGskGnxygZ0xDfACU3oaXR4f7b661lF4QuWUXPcifY2U39bGGDYGLJlWD8OibOdo4UxZCdzqFmqCDCY4i7+0y1eBUtulrUAW3b3ghx10Kz61MzGINEgkdwXezwjl8pY7OSoXi8FGUtoX0qaOmPjy/B3sHvN26oLDtvSlM0eBTNVFrD3i48cHj7ILBTfDB7uAW9boZzkWlVkizqWIS4uGqhQOHCJSkk58KHf/5I+lq63RPb6cv9ePFsHnfGrCXun+QoQlC4iuuE7EmKmu0HTOnKt19s6wckRNT4QEH1ePf9BDM7KWFbFvDK2r75hEhPdFSngB7KFX3BAf51IHZoygSlcJb4ywlZNw81g11PBbemf2PWzh42ZKVMqOdw/NB6XF54RJx0nhVO6xOfbLuGLv5vgZlkssrYm9RpFZmd3PFRY4kAZKvwzXRAqOFMz8ugPCAIMZDKVWigMcTesWenNN6W0VLdFUppDAT0IPs7uWIab0/Rv1YSGbAeuu6ZrbezTvGGPOJDmyINJHYuCjfBQA5E3H1LFMYvH99vefXBmVklZlTw1+QP6hmQRXGRH6zFm7FmJNkGtzR+TKZ5qBRtX3BsCDqWDaWpZGXUN0FQ2QpRpvFfroW7H0OD0ANumUR+nwpg537uidDK4u7cvgIlsNJdtwwSLZuRiRflhu8gSyrBb0RTiebYSswgTfIqntPLyZSzm8Z2Oj6IZAmzdsOG0hD4yWtrVOOKxAvplJyG9hRE7thNFtZNJ7TKtKJdRmyv/+hMuR60Ys6tldjizm916Ii14xXcw2fjGDyKxI19kFLV4MddNbJG3OC/5fImb8Q78zLqiMeT5XIInHtyTWn9ccyPkXDd0ooZY3xECbuNwq/DU16kdj41seb+Ab6H0Yiz0N01mZHAJcikRe7XlFDWiQ24qZvpyb8rszAzVlbsYB9Qh7nirE9A0pHt5A1nicWanxed/GFEwG99uUfEzTUQwOa0YmO2TgqRGKMoCp5tHxPpCf3GXz/CQWQe02SFx5TtZopTk64Fb+o0EBaZw89k0g7zuGcG2vCa1oqmvy2WzLmFZq33SZ4cdOlXefqS/T79CkKTYVLOfI/J39NXpl1mlZYfmgCJUmeT8f969JV4PWDSVRB+rPeINMylUG4y9hGE4jt8G/hMv+6ZndzdQ2aUG/TmLH9VdRvMd1k+/12H2wudM27QmwiqghSD1Oy34LYeLHpVq1OcxKHTxYDBf81v4Dn+k+aTBpvaGP12fLpsSMdWkr0aIhQDSjJDwszJUJZy/3As7BeCaWdtpkKk5loqBpMu6wb4s6/ckaShKJvg/wWR45KwHdEHsdtE6+HpW8Sv2PNZQwFQKeprook8wvmaNx2Bs5oRONJttCjMe504/5Vd/RXd0M5ylEWZzVBQGIz9B5M0yi7ltXWVv/E7ai3wAzO2xIkz0UiezshhM4DGSVu8DEPc0puMwq2pUbYYWlVGdS6CTYy4PpZ6tIMekaIb2UQqcqpO5kgH5qPeBQivkUV09+IidcvQi3zI0vnmkAaPEBDyV8rDVUor7ypyW6fe5dFZVF0S6SDSPN9vOxfJRKOqgiqtHPDqp9wrrQLhF4pz4nUHay1EQqYBt5sfs/Oo2Q4fLGsCdECCeoMKf01CCJZqXdMdADBdZU3BxRsYw0Gmy1ek/vBTeLZKgeg5yhzcUiQteen4WkEtVUzBk2HQ2qm5vgQpv8D+9Rioy3ogf+eMl7aiDq2hgHs/bsXvO/72EXFgaRXRBYdPvvRvdCQaLOAmv6yvI4B20s3sMkWHQldkaeSdRIt7QaQSiz+RYiDYOEODyAuCAtl9uwRpHj1ZAIKJK+GZMMfGfGRyMaSCSs+j5bW1XwZVSHHwF7rz8h5AxzbCXdQW1zbZ06OyyS2aluVlFXtJISPo6/8lwDuw7K3Jw/59PGkOR7RcQufjsFGq4EJSn8luBh+GHQxHhAnZwh0Lbd3F+1N9L+hU9TkqdVK0iLt2Mv9Ld0ALDcidxXbp1H/BRSm4dEQ6PHzQAUXfgOtsDMFL7mvHuJBXsOJUgEXbi6F3BxyOV4GKD2OgF52WOcJr+oTeqqrIdn9InEyxQNLGOraR3hbIznYCEAD+dB/jFNCkBZTWhoyv1WibNsFe07pQ1TySlqxdrcvXfNviNsW9OcaoWBz3c+8SzI5uo3Xxw2IrcweQ+L0G/E3NPPeIvd8XJYp1tmb/BHiTI0W5RxtllfQ1Pjx/wIOY9VIHojXvGkZFewSBgHIIJ5aifAIxPcUDJbs+wV6S9EP4I6G47zrdbnhXeWJitI5XejRPoqciOYVeREaBnogcP7idJHnx8Is2Pj8xgRFO+YbnVS+RIzqebnjSkY65XRmgG3PB92nu2lliR9+yFC7f2y7ONH3llsamQC2dEGvDlCZenzRr5SJQU2saduYWIhAzGPqgz/YjuVP/hmWRVbTOjxq/jqiMcnZwzcALCrtA7eD8k2EO94wP52b9gI/27+/nlBHL+SdnYjZotKiVFhcBTF6831mgTrbr3jPsKH+MBNukHknfPNT0vkTuhfy5Mff6VHWZf5pgWkoCYFcgvxcZl71rZgbffR5SzZ37y5lbrEF5+QSBUIsgfN/fkLlWIO41IRToD6R22nCTOWNCytIDKQa7LaZcsJh92WjiYCW/Dh+sKBevpZgixITJ+walfQiGucEG/70tHboHrY1NlGKh/laMZHbHfny5SII3gFHk1kbQCoAr7Ohu08hr8pIDccP7bSb0mbgMaYKTzS6omH27ktvvBa4DtMUbqod+wr5dqKfDlv1e+jUadeCnJxWLAzjEavtU42jvUoxujBoniSDFPuDzi1t0NNeWVtMPStl9w1Ur9kYcCn8fUkbAJ33dyDURG0Qo8UShpiiJVz2FnkIrnRKidtuYMAMZ579K5LdCVoc0bPXsCCnRuDMhHNzZ3wjCd4FoyI+qo9mbMvuROAOkOFwWhOf2yxSGFzq+Pm/CTH8wnCvzv/M+4E5HizMRLSP9Beos+7y5WYi+d545a3zflhMU3b7q3DHz5Sx1glQZU/tDggBgm40YGBf2WpnhzAM4AferiXYza1EwckP3BFXwFf1rrdVDJVGdGJaumHOfGENBO62+d9Qr9uv7kSA0ypSkGlOq+GaI+enl5POsovj+OBeUvql7eo5EF4aUejgbceWf8Ywio++oJANaRK8ZYXamKBq2bo1CIEF98SmJHVc30AOcTnmtYcPjx19q1MI9FHfcREywC9nlbyQWBnt7/G5q5YvKZd1ZmhwvsY4g0NT1Lb1JB441f6v6HV7xVgmc6RicdfdwnTFB/7Q/JIoKDEii+4Xa7geTLx/dCml8Nvm+EFNKx4kqr3GSxJbImTplhxejFOw4Vw4WIvgumNKRoJy+h5h5RmskYDWYaEa50cr2M2NQDi1gRhPBNYlV0fv0JiJ298cl2zBCvKjWIRrnTfxYzZa+c0eSr/2pWow55lrG8HIbJt8/z4UZRzcQH85EC10cb77PhYuW0r0tlHJ6/73bxC4WHV4OuVHPNdL5s/h0m0JvtwWYzrBgqkHcmyxa+n4gcSNyCH+zEjuzzQAOa/J2GBgV2YyCoisK5Uu1kw+NJ2Dacqo0bXjeYgBy7YYKRoh/NzDgrdiDeow0Cp2+ajuhckZoZD9VG6kowXMDOyY+e42ipOVx5wJLh02eDqJl3zzhdHXhjRCs2dbfmVR9KFzfA9CK8lWKizaYMRPBC3aQ4Nb9iEV3BFc/4y87puXhGdpgz4McQBA9PDK7VMNHMufYuOU0iJwmVCEq8Sw3oHns++GxCP3rsN1jodfTEfIGJkU6MSFWo21qH9JyFc5RPT0Bd0XXbON6oEAXakIIB5cvzchc8IQSuwOQaf0G4DcYu7QpZowv0Du1JJa1dTkgMuyq1vvUGpZyQU6yllqehPceyIph/wkAWrX3BTu9wjwzxccqdgE7KZbtFaIvm9GzFVGpMjptGJMziNXNDlnXkm9IFTme4wsgJPXZxXF07q+RJwnRnzRZGmGJZnziRIZGDHravEqnlTTuZUcptnL/h5e3Vdfj2YZj8FdrqC4Fbdwv2AZrmhUbqwWhmWtW7TQakjR1iRFQWhmYoqA8JagoJNlY8DBOB5Q9B11VUupvZWbnGd3br6Ypt5f2v/tjPinCDrhdjA8p96NR/qENmH6vi52/WC4EdB8S/+Q7THfvnrETM8xNXY8mfWgPRD/wWdQERweCtN1bmiZY9vp08xZjzE7AnJp8gDlD7Im8e5sBnBWA2gYaq40iseH60R3PiAlTp0l+Qhc4t0k8HvLWZ6FF4fGEE/DBQjDiEo4AtupCHM+q8gaQKhq4+JjTI+5DSVSkrYxVaXlYwx3Ll0Ids3RD+oZgaL/S5/4BMhLtAoBCc5VG1B745LvitZbpFgnjt4sflZk/BquGZ6E+6U5yjuNw+YYL1cNpyZiVVckulPyDGCHarKCgowEUqPElZplAsaq8uJEFKpKs9sg/XNAAllyY7mGFko7Qi3qM3gzHmrO9arX0rwCKlNQIwD0nzvEkpIabewFZVzsXWcdmog0gL5Xs+iAtQ1dsomKGYkC32r66SoK1fQoOlNMLXOKjt2Yd24BFj/rSxRRBu3JwlBaauT685gdem0P9sS83gEyhjSJ5E/nUWm9xWnjc40XMOHmFuA01KSE8gBSmwpkNsFxRoYs5cXs0/X9tVjgbkieoA+1aXBd/S1IT6UkOPd9Z5Iira3r8FxsrbPu/yMutdXuhW7VDp1jdQr3wLvTFEVtVs/Nh8AMNhdtB8fgBpYz7GNmw/5eSa3CHEwcJDQVa2VTZvfj8Hj48L7IhBcBCUBFT6WBl9gfz6ltXACKjiYQ2PEeN1GaYGkWdeiqlKIqLOyMkc2QiLQONtWtxPA3tHuYMo9L+JDrYlmKxKob3MjSIvzDuT5+jhbV/a1fDZrsJnZjweeOOovAdO8cSW5iiNVUpLxsYlwVWy5snmGZDpPcJ2lL/vq6rN2FCqc1bWVYhlEL8mPhKa56U3ZbpHGV9H00Z357cu9YmTi9uk5a7p0CUwpxRJOzSKWgvpPkmlCmCdFOjH6m8etq0QHjKdd+iiLfrHFzhzMWNfGbUJ9vXsXW41MJlHUePMYvQNeqRfJ8sCq5cz0+d+L3eFYHCjsvNyZLFeLj7G7aL8EBgutdeBs5iJNqgbifSfjOk7qWumMEXWSLXER6i7yQGkHzTWMdisJSYauYpPfiKtbzUzhqeLtY1n+etuExMpbsgPyznpL0ZyyKtHkLyCwIaxlNWH0WwdzbAJA9GlcuHYiQ/+tvalNyp9u0wG6vWFJ0bMfPZcF6/8rolvu/Og3F4DDk/kb2Y9mzaZsPEzsyDFljmjr/vBxodXxr2KGX+b7AwypzoAkB7rRSYG/Sl5JWv9VK/N+2WMtelj/5WdWTvpSzM1sX3/E0t3sZs9rpGKJbSUegQBKb/xp9gmT1yTN0i/Jb2ZHKvf6141YJMt8IWhgKsIJ8hAdftUcKm5fdmcUkADwQIYddqdk4LWyz8/HQVsKEw6C8MThfB1P9hlIZIS5gHOGC+bt5ZH/6cdNQ+K6n0Lebznq6iUX2lxetOvxRPQzCemlQC46j9CEtVfAOdqoOz0dRZpOuXHrl0HRyQxlosqSZoTk6KAkEkxqNh0AwhazQHz8eO0pu0uVWtTKCb6wZ2Hb/Kqa/9xQoI/k3OzFZCdpPe2szRrpUtqi9pi6dtOhat0tEQy/n4h7DMDYo/QsoJutKk9Xd3bqGXRunKdIDcP5vCxf/zfk71rccOm1mERjPNtNKYTVSFALJRndezI3O9nUIjCFoUVCk8tmgL7QfKLds+Px+M4DeKS9VmRgbktoar4qzbvcwQ3NcuSwHDvfCfM73Z+D6tukRIVOaJPkJ5O1UflX0+tRwTDtVxdt1QIIWYXLfFT2qNSqfbqR+LMwuTtRwK33VtV/FpKbqZlR0V2sC7WhN7JJO8m600mSWmLTjKlqnb1zAoQroN2U1vLFluDL9712JxfWZw9W7S6SnBqkE/LTDV5Bz2euwAAESkwfZfvAYWrrHctMicT/6o4d9KvOI2e2rUtBQCBbp9nJS81qaL5DWiGLQV0O/cjL5T9uZcyfnSLZVkJow95XUVfNQK3yW/TIfuhYVyy8VC10VvAwvXZI4bmR81W5B7tYOUeQNvlcvl28LOmGu3TAO+UpgBwnq0L54B7id7iDG/Q0InC4yr/GnLD8W7PFgA3vt/EKtaymjGLlA2ig5F+dJiJVlAGgRF/lFlb2ZyGuEyZRYguTU2863qiDnFVxFB4ksDK8bwzI7qJ+YAM4PUOAAFQOEDmwzlUmboQmSynQ0RHzG8C1ANShiPGvnoUk1m3j2Z7lsIi1Srnxp2rvK3STzUCbJxdus5qdjwNOCUM4wZtUxBLGLLKeJ80Ybdwskx9lrqWqDBEB1myx4wpy0tzmRNC/DyicZGNa4fg+6vpht/aru7N8/Ut6WwsrmCKT+VQEJW8DLNEg4cT/Mf6tl8vJKvPn2Ja5VS44/4HMhhsTrQVz9RdYp3wUOQdKN8trn8D4nHssBgpcmKVbUzVyvhu/RTEgyZiL8MCRxx11xY8I4UTAAiKLeli85Pyi2FqCWa65svUxdk+AzNjt61Uc4nOwL7FNSNYIYqMqW96CBZmQahjRlEBgbh9LyI/ZycVs2CRerYWiFCGhsWQQ/SDsRL3pcqozZme9uVvWf6NLe1snQ774FkwWs0+VMmQTKmS/qst1qIylQbXJrOHEYOR/+jTDbZt7STBGHAJtMLPDRDwxlIEVcqlfrA1w/+Nc8FHtw+FHjOAz6KPsrj8++pOr2L8vOxaJdKLsyqO+cLzxFEJQyStwcLMb307TNPTTJSvDTRzIvGZv+XnU4MtGbCvtZFMwdagqrst2QBMWgY94cFu21nWfUMZ5rv3EX5K8d5QIkPMEkv2ZwvGIKhhRiWNfn08l0JMaJUtPQkcCVIUOFMUa49aLdWYqzaUKbv7tKZzAUZJggGAGmS7l8fYzPObE4jWDSGXE3jUdZx7g1pGhqgQlORJ+him9nVRB5JkwyWDORSvB3BeEIBl45ucwacVtJzumSFQwUJ55Lv8POD7yfn6CQskKN+2LXxG9SijgPzumtn3jXUXeEIbqC12QiS87ljfUSjQjwrRx/CYTC97idBtCDZaxlZIMiHiRgAsSbAWR24CznlnoxVY9A0sSSk5VHyqJETYa2/+UeMc3RXk/S3Q6JBSw8FEXwOBQGDqg95misJMOJwN8Z/EJge0q0J8xCj0ItBApD3Z0UrmPUFbP36exO3zrgEzVYb/M73mJeQfx6g8X8HEX11Y7UkvQ45NaJT9flCcxq8FrbcY8DhaynsvPKlIGdHBz0iHeAXWTj3nqylsAOj2iOhr9TbK8uPIWlaRheYhNxaw4K+bLh6WO7ByvfKvDMHQf1MyC+ymPqGS1lEqGPmcZwc5JiLPG+SEpQmerVm57iaPrRqMPRe08/teUvqgmJn97w5ECaAtywoWrYpux8qUfvwhftDkTiIAVYt+TLRN3w36+6KvsEFcqas1GJLqJNNpXlT4+/1tVga/dmAE8QG12/cGWmvi3doCIsuLj0w6sNxqhv7VJlcNlh38gG1FW7XLCkthS5YY/GYri1JE/0RUoWanfttskDvK1l99N4isCLJL9Aw1Qc1YCllx+UWW8YwtUU/rTMM60td+Vxm2pNiaz3dMN21GlAHeqFX9gVK1wFXSWwgV9MQNw2HeJyjWRXoOM+Uqb+62OSe1cPZFU9XpKlHcWdx/3Cd+NbDUhe7QTLtP0cDkCMcj/TvU3lmxTQaBsmTK5vy6Zh7AAEWIJW+ofk4gmXyxZBPv54+sQIQPI1aaL/Z74w/ssFKkAAABVmhoRbyxoVUWWbot/+4a5TvCGsJBXvbcuFRh9MEJkf02OkmB7nraBsBgO+JPiKg/KU03TNl/wQY917JySLmdmawQL9yy/EdoOzW8niCTPt0Qg2n1buUXaUdbiUxUFLdU/KOo2uOREAxe3Z3SZjyMAXKJ2/1CkcOoL671FJI8bli0UfXvKIeHZY88NXQKEIlUxdyl+IYbouYf3zKeOg82a9DnDwbBQn8QHQgOJQzr4+rSokL9nwKkhZhJ+lVtEYmUF6MDIg5/Ouph8NJH50hu+YHQTq/hgHPejDjOaoB2jRw6ODxmlLsjVWxgwVKUVZNI0Q9B99pacz0qDacbyW8MN1PM2iI1hS+c95QBIZ6krGGE0f93DFrGlOd+OcyIhSn42ddeuiq3zxxzOwBDwgGnjNluXFXOEfeG1yOF9OEPl0DXbK81QMxlFgoAkc9Jdkyur00UtEbdC+SMdXKSgVYdQVmPsimePXHmuUl8ejnQ5+oYXMajK1zOZ4ZJABYtmmn1TCcjGhBKkkdfsSHkMGlGQAAAAAAAAAAAAA=';
/* ================================================================
   CONFIG MODULE
================================================================ */
const Config = (() => {
  const KEY = 'govcms_config_v1';
  const REMOTE_URL = './config.json';
  const CORE_FALLBACK_URL='https://script.google.com/macros/s/AKfycbyHXQiVdKdmAJ_bL7FKFmWei2c1Uy1xP2IGrTaE7Gzgz_8DjaGmfS4h8eIELezsa9s/exec';
  const defaults = {
    apiUrl:CORE_FALLBACK_URL,
    appName:"MEDIA WADUL GUS'E",
    organization:"Wadul Gus'e",
    logoText:'WG',
    listeningApiUrl:''
  };
  let savedConfig={};
  try{savedConfig=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{savedConfig={}}
  // v1.15.9: API URL tidak lagi dibaca dari localStorage. Semua perangkat memakai konfigurasi pusat.
  if(savedConfig&&Object.prototype.hasOwnProperty.call(savedConfig,'apiUrl')){
    try{delete savedConfig.apiUrl;localStorage.setItem(KEY,JSON.stringify(savedConfig))}catch{}
  }
  const data = {...defaults, ...savedConfig, apiUrl:defaults.apiUrl};
  if(!data.appName || /GovContent CMS/i.test(data.appName)) data.appName="MEDIA WADUL GUS'E";
  const remote={loaded:false,source:'Fallback bawaan',configVersion:'',updatedAt:'',error:''};
  const validApiUrl=url=>!url||/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:[?#].*)?$/i.test(String(url).trim());
  // v1.22.9: config.json tidak boleh mengalihkan aplikasi ke Fonnte Gateway.
  // URL pusat divalidasi lewat health JSONP sebelum dijadikan API aktif.
  function probeCoreApiUrl(url,timeoutMs=2400){
    return new Promise(resolve=>{
      let done=false,timer;const cb='MWG_CFG_PROBE_'+Date.now()+'_'+Math.random().toString(36).slice(2),script=document.createElement('script');
      const finish=result=>{if(done)return;done=true;clearTimeout(timer);try{delete window[cb]}catch{window[cb]=undefined}script.remove();resolve(result)};
      window[cb]=response=>{
        const d=response?.data||{},signature=[d.app,d.message,d.version].filter(Boolean).join(' '),isGateway=/FONNTE|GATEWAY/i.test(signature),isCore=response?.ok===true&&!isGateway&&(/MEDIA WADUL/i.test(signature)||/Google Apps Script API aktif/i.test(signature));
        finish(isCore?{ok:true,data:d}:{ok:false,reason:isGateway?'Endpoint adalah Fonnte Gateway, bukan Core Media Wadul.':'Endpoint tidak dikenali sebagai Core Media Wadul.'});
      };
      try{
        const u=new URL(String(url||''));u.searchParams.set('action','health');u.searchParams.set('payload','{}');u.searchParams.set('callback',cb);u.searchParams.set('_',String(Date.now()));
        script.async=true;script.referrerPolicy='no-referrer';script.src=u.href;script.onerror=()=>finish({ok:false,reason:'Health probe endpoint gagal dimuat.'});timer=setTimeout(()=>finish({ok:false,reason:'Health probe endpoint timeout.'}),timeoutMs);document.head.appendChild(script);
      }catch(err){finish({ok:false,reason:String(err?.message||err)})}
    });
  }
  async function loadRemote(force=false){
    const cb=`v=${encodeURIComponent(APP_VERSION)}&t=${Date.now()}`;
    const controller=typeof AbortController!=='undefined'?new AbortController():null;
    const timer=controller?setTimeout(()=>controller.abort(),3500):null;
    try{
      const res=await fetch(`${REMOTE_URL}?${cb}`,{cache:'no-store',credentials:'same-origin',...(controller?{signal:controller.signal}:{})});
      if(!res.ok)throw new Error(`HTTP ${res.status}`);
      const cfg=await res.json();
      const apiUrl=String(cfg?.apiUrl||'').trim();
      if(!apiUrl)throw new Error('apiUrl pada config.json kosong');
      if(!validApiUrl(apiUrl))throw new Error('apiUrl pada config.json bukan URL Apps Script /exec yang valid');
      // v1.22.10: URL Core resmi tidak perlu menunggu health probe saat boot.
      // Ini mencegah cold-start GAS >2,4 detik membuat aplikasi jatuh ke endpoint fallback.
      if(apiUrl!==CORE_FALLBACK_URL){
        const probe=await probeCoreApiUrl(apiUrl,6000);
        if(!probe.ok)throw new Error('config.json ditolak: '+String(probe.reason||'endpoint bukan Core Media Wadul'));
      }
      data.apiUrl=apiUrl;
      data.listeningApiUrl=String(cfg?.listeningApiUrl||'').trim();
      // v1.24.4: simpan URL Listening terakhir yang valid secara lokal.
      // Startup utama tetap memakai Core fallback, tetapi modul Listening tidak perlu
      // menunggu config.json lagi pada reload berikutnya.
      try{
        const prev=JSON.parse(localStorage.getItem(KEY)||'{}');
        delete prev.apiUrl;
        if(data.listeningApiUrl)prev.listeningApiUrl=data.listeningApiUrl;else delete prev.listeningApiUrl;
        localStorage.setItem(KEY,JSON.stringify(prev));
      }catch{}
      remote.loaded=true;remote.source='GitHub config.json • Core terverifikasi';remote.configVersion=String(cfg?.config_version||cfg?.version||'');remote.updatedAt=String(cfg?.updated_at||'');remote.error='';
      return {ok:true,...remote,apiUrl:data.apiUrl,listeningApiUrl:data.listeningApiUrl};
    }catch(err){
      // Selalu kembali ke Core fallback; jangan mempertahankan URL remote yang gagal validasi.
      data.apiUrl=CORE_FALLBACK_URL;
      remote.loaded=true;remote.source='Fallback Core terverifikasi';remote.error=String(err?.name==='AbortError'?'Timeout config pusat; memakai Core fallback bawaan.':(err?.message||err));
      // Jangan hapus listeningApiUrl last-known-good ketika config pusat sedang lambat.
      return {ok:false,...remote,apiUrl:data.apiUrl,listeningApiUrl:data.listeningApiUrl||''};
    }finally{if(timer)clearTimeout(timer)}
  }
  const roles = {SUPERADMIN:'SUPERADMIN', ANALIS:'ANALIS', STAF:'STAF'};
  const briefStatuses = ['Draft','Planning','Produksi','Review','Publish','Insight'];
  const approvalStatuses = ['Draft','Review','Approved','Publish','Batal'];
  const approvalStatusIcons = {'Draft':'📝','Review':'👀','Approved':'✅','Publish':'🚀','Batal':'🚫'};
  const taskStatusIcons = {'Belum mulai':'⏳','Proses':'🔧','Review':'👀','Revisi':'🔁','Selesai':'✅'};
  const taskStatuses = ['Belum mulai','Proses','Review','Revisi','Selesai'];
  const priorities = ['Rendah','Sedang','Tinggi','Urgent'];
  const pillars = ['Tindak Lanjut',"Kasih Tau Gus'e",'Jember Stats',"Kabar Gus'e",'Jember Punya','Live','Homecare',"Sidak Gus'e",'Lainnya'];
  const categories = ['Video','Carousel','Single Post','Live'];
  const jobs = ['Host','Videografer','Editor','Scriptwriter','Desainer','Copywriter','Publikasi','Social Media','Dokumentasi','Talent','Lainnya'];
  const audiences = ['Masyarakat umum','Anak muda','Lansia','Ibu rumah tangga','Pelajar','Mahasiswa','ASN','Pelaku UMKM','Petani','Nelayan','Tenaga kesehatan','Kelompok rentan','Lainnya'];
  const pillarColors = {'Tindak Lanjut':'#d946ef',"Kasih Tau Gus'e":'#facc15','Jember Stats':'#ec4899',"Kabar Gus'e":'#16a34a','Jember Punya':'#f97316','Live':'#dc2626','Homecare':'#7DD3FC',"Sidak Gus'e":'#ea580c','Lainnya':'#475569'};
  const pillarTextColors = {'Tindak Lanjut':'#ffffff',"Kasih Tau Gus'e":'#422006','Jember Stats':'#ffffff',"Kabar Gus'e":'#ffffff','Jember Punya':'#ffffff','Live':'#ffffff','Homecare':'#0C4A6E',"Sidak Gus'e":'#ffffff','Lainnya':'#ffffff'};
  const pillarAliases = {
    tindaklanjut:'Tindak Lanjut',
    kasihtauguse:"Kasih Tau Gus'e",
    kasihtahuguse:"Kasih Tau Gus'e",
    jemberstats:'Jember Stats',
    kabarguse:"Kabar Gus'e",
    jemberpunya:'Jember Punya',
    infografis:'Jember Stats',
    live:'Live',
    homecare:'Homecare',
    sidakguse:"Sidak Gus'e",
    lainnya:'Lainnya'
  };
  const pillarKey = value => String(value??'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
  const resolvePillar = value => pillarAliases[pillarKey(value)] || String(value??'').trim() || 'Lainnya';
  const getPillarColor = value => pillarColors[resolvePillar(value)] || pillarColors.Lainnya;
  const getPillarTextColor = value => pillarTextColors[resolvePillar(value)] || pillarTextColors.Lainnya;
  const save = patch => {
    const safe={...(patch||{})};
    delete safe.apiUrl;
    Object.assign(data,safe);
    const local={...safe};
    try{const prev=JSON.parse(localStorage.getItem(KEY)||'{}');delete prev.apiUrl;localStorage.setItem(KEY,JSON.stringify({...prev,...local}))}catch{}
  };
  const remoteInfo=()=>({...remote});
  return {data,save,loadRemote,remoteInfo,REMOTE_URL,CORE_FALLBACK_URL,probeCoreApiUrl,roles,briefStatuses,approvalStatuses,taskStatuses,priorities,pillars,categories,jobs,audiences,pillarColors,pillarTextColors,resolvePillar,getPillarColor,getPillarTextColor,approvalStatusIcons,taskStatusIcons};
})();

/* ================================================================
   UTILITY MODULE
================================================================ */
const Utils = (() => {
  const q=(s,p=document)=>p.querySelector(s), qa=(s,p=document)=>[...p.querySelectorAll(s)];
  const esc=v=>String(v??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const id=(prefix='ID')=>`${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,7).toUpperCase()}`;
  const dateKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const toDateKey=v=>{
    if(v===null||v===undefined||v==='')return '';
    if(v instanceof Date)return isNaN(v)?'':dateKey(v);
    if(typeof v==='number'&&Number.isFinite(v)){
      if(v>1e11){const d=new Date(v);return isNaN(d)?'':dateKey(d)}
      if(v>1e9){const d=new Date(v*1000);return isNaN(d)?'':dateKey(d)}
      if(v>20000&&v<100000){const d=new Date(Date.UTC(1899,11,30)+v*86400000);return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`}
    }
    const s=String(v).trim();
    let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return `${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
    m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/);if(m)return `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
    const d=new Date(s);return isNaN(d)?'':dateKey(d)
  };
  const sameDate=(v,key)=>toDateKey(v)===toDateKey(key);
  const today=()=>dateKey();
  const isoNow=()=>new Date().toISOString();
  const formatDate=(v,opt={day:'2-digit',month:'short',year:'numeric'})=>{const k=toDateKey(v);if(!k)return v?String(v):'-';const d=new Date(k+'T00:00:00');return d.toLocaleDateString('id-ID',opt)};
  const formatDateTime=v=>{if(!v)return '-';const d=new Date(v);return isNaN(d)?String(v):d.toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})};
  const num=v=>new Intl.NumberFormat('id-ID').format(Number(v)||0);
  const parseJSON=(v,fallback=[])=>{if(Array.isArray(v)||typeof v==='object'&&v!==null)return v;let cur=v;for(let i=0;i<3&&typeof cur==='string';i++){const text=cur.trim();if(!text)return fallback;try{cur=JSON.parse(text)}catch{return fallback}}return Array.isArray(cur)||typeof cur==='object'&&cur!==null?cur:fallback};
  const initials=n=>String(n||'U').split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
  const debounce=(fn,wait=250)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),wait)}};
  const idle=(fn,timeout=120)=>{if('requestIdleCallback' in window)return requestIdleCallback(()=>fn(),{timeout});return setTimeout(fn,0)};
  const toast=(msg,type='')=>{const el=document.createElement('div');el.className=`toast ${type}`;el.textContent=msg;q('#toastRoot').appendChild(el);setTimeout(()=>el.remove(),3200)};
  const statusBadge=s=>{const c=/publish|selesai|approved|insight/i.test(s)?'green':/review|planning|proses/i.test(s)?'blue':/revisi|urgent/i.test(s)?'red':/produksi/i.test(s)?'orange':'gray';return `<span class="badge badge-${c}">${esc(s||'-')}</span>`};
  const download=(name,content,type='text/plain;charset=utf-8')=>{const b=new Blob([content],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},100)};
  const copy=async text=>{try{await navigator.clipboard.writeText(text);toast('Berhasil disalin','success')}catch{const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('Berhasil disalin','success')}};
  const modal=(title,body,foot='',size='')=>{q('#modalRoot').innerHTML=`<div class="modal-overlay"><div class="modal ${size}"><div class="modal-head"><h3>${esc(title)}</h3><button class="close-btn" data-close-modal>✕</button></div><div class="modal-body">${body}</div>${foot?`<div class="modal-foot">${foot}</div>`:''}</div></div>`;qa('[data-close-modal]').forEach(x=>x.onclick=closeModal);q('.modal-overlay').addEventListener('click',e=>{if(e.target.classList.contains('modal-overlay'))closeModal()});LongTextEditor.mountAll(q('#modalRoot'))};
  const closeModal=()=>q('#modalRoot').innerHTML='';
  const printDocument=(title,html,existingWindow)=>{const w=existingWindow||window.open('','_blank','width=900,height=800');if(!w){toast('Pop-up diblokir browser','error');return}w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:Arial,sans-serif;color:#111827;margin:0}.page{padding:38px 48px}.header{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #be185d;padding-bottom:14px}.logo{width:58px;height:58px;border-radius:14px;background:#fff;display:grid;place-items:center;overflow:hidden;border:1px solid #e5e7eb}.logo img{width:100%;height:100%;object-fit:contain}.org{font-size:12px;color:#64748b}.title{font-size:24px;margin:24px 0 5px}.date{font-size:12px;color:#64748b;margin-bottom:24px}.section{margin:18px 0}.section h3{font-size:13px;text-transform:uppercase;color:#be185d;border-bottom:1px solid #e5e7eb;padding-bottom:6px}.section p,.section li,.section td,.long-text-content{font-size:12px;line-height:1.65}.long-text-content{white-space:pre-wrap;overflow-wrap:anywhere}.section table{width:100%;border-collapse:collapse}.section th,.section td{border:1px solid #e5e7eb;padding:8px;text-align:left}.footer{margin-top:40px;border-top:1px solid #e5e7eb;padding-top:10px;font-size:10px;color:#f9a8d4;text-align:center}@media print{@page{size:A4;margin:0}.no-print{display:none}}</style></head><body><div class="page"><div class="header"><div><strong>${esc(Config.data.organization)}</strong><div class="org">Content Management System</div></div><div class="logo"><img src="${APP_LOGO_DATA}" alt="Logo MEDIA WG"></div></div>${html}<div class="footer">Dokumen dibuat melalui ${esc(Config.data.appName)} • ${new Date().toLocaleString('id-ID')}</div></div><script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></body></html>`);w.document.close()};
  const xmlEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const exportXls=(name,sheets)=>{let worksheets='';Object.entries(sheets).forEach(([sheetName,rows])=>{worksheets+=`<Worksheet ss:Name="${xmlEsc(sheetName.slice(0,31))}"><Table>`+rows.map(r=>'<Row>'+r.map(c=>`<Cell><Data ss:Type="${typeof c==='number'?'Number':'String'}">${xmlEsc(c)}</Data></Cell>`).join('')+'</Row>').join('')+'</Table></Worksheet>'});const xml=`<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">${worksheets}</Workbook>`;download(name,xml,'application/vnd.ms-excel')};
  const formData=form=>Object.fromEntries(new FormData(form).entries());
  const beginSubmit=(button,message='Apakah data sudah benar dan siap disimpan? Klik OK satu kali saja untuk mencegah data ganda.',busyText='Menyimpan...')=>{
    if(!button)return null;
    if(button.dataset.submitting==='1'){toast('Data sedang diproses. Mohon tunggu hingga selesai.','error');return null}
    if(!window.confirm(message))return null;
    const original=button.innerHTML;
    button.dataset.submitting='1';button.disabled=true;button.innerHTML=`⏳ ${esc(busyText)}`;
    return ()=>{if(button.isConnected){button.disabled=false;button.innerHTML=original;delete button.dataset.submitting}}
  };
  return {q,qa,esc,id,today,dateKey,toDateKey,sameDate,isoNow,formatDate,formatDateTime,num,parseJSON,initials,debounce,idle,toast,statusBadge,download,copy,modal,closeModal,printDocument,exportXls,formData,beginSubmit};
})();

/* ================================================================
   CONFIRMED SIMPLE CRUD v1.15.2
   Validasi form dilakukan lebih dahulu. Setelah konfirmasi, UI berubah
   secara optimistic/local-first dan sinkronisasi berjalan di belakang.
================================================================ */
const CrudConfirm = (() => {
  const configs={
    saveBrief:{form:'briefForm',entity:'Brief'},
    saveTask:{form:'taskForm',entity:'Tugas'},
    saveHot:{form:'hotForm',entity:'Hot Issue'},
    saveHotAnalyze:{form:'hotForm',entity:'Hot Issue dan analisis AI'},
    saveMeeting:{form:'meetingForm',entity:'Rapat'},
    saveAccount:{form:'accountForm',entity:'Akun'},
    saveTemplate:{form:'templateForm',entity:'Template'},
    saveFootage:{form:'footageForm',entity:'Footage'}
  };
  const label=(cfg,form)=>{
    const id=String(form?.elements?.id?.value||'').trim();
    return id?`Simpan perubahan ${cfg.entity}? Tampilan akan langsung berubah dan server disinkronkan di belakang.`:`Tambahkan ${cfg.entity} baru? Data akan langsung tampil dan server disinkronkan di belakang.`
  };
  document.addEventListener('click',e=>{
    const btn=e.target.closest('button[id]');if(!btn)return;const cfg=configs[btn.id];if(!cfg)return;
    const form=Utils.q('#'+cfg.form);if(form&&!form.reportValidity()){e.preventDefault();e.stopImmediatePropagation();return}
    if(btn.disabled||btn.dataset.submitting==='1'){e.preventDefault();e.stopImmediatePropagation()}
  },true);
  return {configs};
})();


/* ================================================================
   LOCAL DATABASE MODULE (DEMO MODE)
================================================================ */
const LocalDB = (() => {
  const KEY='govcms_demo_db_v3';
  const seed=()=>({
    accounts:[
      {id:'ACC-001',username:'admin',password:'admin123',nama:'Farhan',whatsapp:'6281234567890',role:'SUPERADMIN'},
      {id:'ACC-002',username:'analis',password:'analis123',nama:'Dina Analis',whatsapp:'6281234567891',role:'ANALIS'},
      {id:'ACC-003',username:'manda',password:'staf123',nama:'Manda',whatsapp:'6281234567892',role:'STAF'},
      {id:'ACC-004',username:'rudi',password:'staf123',nama:'Rudi',whatsapp:'6281234567893',role:'STAF'}
    ],
    briefs:[
      {id:'BRF-001',tanggal:'2026-07-24',judul:'Launching Layanan Home Care Jember',detail_brief:'Video edukasi alur layanan Home Care dan cara mengakses layanan melalui kanal Wadul Gus\'e.',tujuan_konten:'Meningkatkan pemahaman masyarakat tentang layanan kunjungan kesehatan ke rumah.',konten_pilar:"Kasih Tau Gus'e",kategori_konten:'Video',target_audience:['Masyarakat umum','Lansia','Kelompok rentan'],custom_audience:'',hot_issue_id:'HOT-001',target_realistis:25000,target_optimis:60000,target_ambisius:120000,petugas:['Farhan','Manda','Rudi'],jobdesk:[{petugas:'Farhan',jobdesk:['Scriptwriter','Copywriter']},{petugas:'Manda',jobdesk:['Host','Talent']},{petugas:'Rudi',jobdesk:['Videografer','Editor']}],deadline:'2026-07-24',status:'Publish',approval_status:'Publish',link_konten:'https://youtube.com/',insight_reach:87500,hasil_performa:'Performa di atas target optimis. Retensi tinggi pada 10 detik pertama.',created_by:'Farhan',created_at:'2026-07-22T08:30:00Z',updated_at:'2026-07-24T11:00:00Z'},
      {id:'BRF-002',tanggal:'2026-07-25',judul:'JFC 2026: Artwear Carnival',detail_brief:'Liputan rangkaian Artwear Carnival, interaksi penonton, dan highlight kostum.',tujuan_konten:'Meningkatkan awareness agenda JFC 2026.',konten_pilar:"Kabar Gus'e",kategori_konten:'Live',target_audience:['Masyarakat umum','Anak muda'],custom_audience:'Wisatawan luar Jember',hot_issue_id:'HOT-002',target_realistis:40000,target_optimis:90000,target_ambisius:180000,petugas:['Manda','Rudi'],jobdesk:[{petugas:'Manda',jobdesk:['Host']},{petugas:'Rudi',jobdesk:['Videografer','Dokumentasi']}],deadline:'2026-07-25',status:'Produksi',approval_status:'Approved',link_konten:'',insight_reach:0,hasil_performa:'',created_by:'Farhan',created_at:'2026-07-23T10:00:00Z',updated_at:'2026-07-25T01:00:00Z'},
      {id:'BRF-003',tanggal:'2026-07-26',judul:'Infografis Jadwal Grand Carnival JFC',detail_brief:'Infografis jadwal open gate, parade, rute, serta imbauan lalu lintas.',tujuan_konten:'Memberikan informasi jadwal secara ringkas.',konten_pilar:'Jember Stats',kategori_konten:'Carousel',target_audience:['Masyarakat umum','Anak muda'],custom_audience:'',hot_issue_id:'HOT-002',target_realistis:30000,target_optimis:70000,target_ambisius:150000,petugas:['Farhan'],jobdesk:[{petugas:'Farhan',jobdesk:['Copywriter','Desainer']}],deadline:'2026-07-25',status:'Review',approval_status:'Review',link_konten:'',insight_reach:0,hasil_performa:'',created_by:'Farhan',created_at:'2026-07-24T04:00:00Z',updated_at:'2026-07-24T05:00:00Z'}
    ],
    tasks:[
      {id:'TSK-001',brief_id:'BRF-001',judul_tugas:'Launching Layanan Home Care Jember - Scriptwriter',petugas:'Farhan',jobdesk:'Scriptwriter',deadline:'2026-07-24',prioritas:'Urgent',status:'Selesai',catatan:'Script final sudah digunakan.',created_by:'Farhan'},
      {id:'TSK-002',brief_id:'BRF-002',judul_tugas:'JFC 2026: Artwear Carnival - Host',petugas:'Manda',jobdesk:'Host',deadline:'2026-07-25',prioritas:'Tinggi',status:'Proses',catatan:'Briefing host pukul 16.00.',created_by:'Farhan'},
      {id:'TSK-003',brief_id:'BRF-002',judul_tugas:'JFC 2026: Artwear Carnival - Videografer',petugas:'Rudi',jobdesk:'Videografer',deadline:'2026-07-25',prioritas:'Tinggi',status:'Belum mulai',catatan:'Siapkan baterai dan interkom.',created_by:'Farhan'},
      {id:'TSK-004',brief_id:'',judul_tugas:'Backup aset foto rapat',petugas:'Manda',jobdesk:'Dokumentasi',deadline:'2026-07-25',prioritas:'Sedang',status:'Review',catatan:'Tugas mandiri.',created_by:'Manda'}
    ],
    hotIssues:[
      {id:'HOT-001',tanggal:'2026-07-22',judul:'Peluncuran Home Care Jember',deskripsi:'Masyarakat membutuhkan penjelasan prosedur dan sasaran layanan.',link:'https://example.com/home-care',sumber:'Aduan masyarakat',status:'Proses',sentimen:'Netral',kategori:'Kesehatan',urgensi:'Sedang',ringkasan:'Warga membutuhkan informasi yang lebih jelas tentang prosedur dan sasaran layanan Home Care.',kata_kunci:'home care, layanan kesehatan, prosedur',konten_pilar:"Kasih Tau Gus'e",rekomendasi_ai:'Buat konten edukasi alur layanan, syarat, sasaran, dan kanal pengajuan.',skor_prioritas:65,ai_model:'demo-gemini',ai_analyzed_at:'2026-07-22T09:00:00Z',created_by:'Dina Analis'},
      {id:'HOT-002',tanggal:'2026-07-24',judul:'Rangkaian JFC 2026',deskripsi:'Jadwal parade dan kebutuhan informasi akses publik.',link:'https://example.com/jfc',sumber:'Agenda daerah',status:'Belum Ditindaklanjuti',sentimen:'Netral',kategori:'Pariwisata',urgensi:'Sedang',ringkasan:'Publik membutuhkan jadwal parade dan informasi akses selama rangkaian JFC 2026.',kata_kunci:'JFC 2026, jadwal, akses publik',konten_pilar:"Kabar Gus'e",rekomendasi_ai:'Buat infografis jadwal, rute, akses, dan imbauan lalu lintas.',skor_prioritas:58,ai_model:'demo-gemini',ai_analyzed_at:'2026-07-24T08:00:00Z',created_by:'Dina Analis'}
    ],
    meetings:[
      {id:'RPT-001',tanggal:'2026-07-24T09:00',judul_rapat:'Koordinasi Liputan JFC 2026',peserta:'Farhan, Manda, Rudi, Tim Streaming',agenda:'Pembagian titik kamera, rundown, dan mitigasi jaringan.',notulen:'Kamera utama di red carpet, kamera mobile mengikuti artis, operator grafis menyiapkan lower-third.',keputusan:'Menggunakan 4 kamera dan 1 koneksi cadangan.',follow_up:'Rudi cek perangkat; Manda finalisasi pertanyaan host.',deadline_followup:'2026-07-24',file:'',status_followup:'Proses'},
    ],
    templates:[
      {id:'TPL-001',nama:'Edukasi',detail_brief:'Jelaskan masalah, alur layanan, syarat, dan CTA.',tujuan_konten:'Memberikan edukasi publik.',konten_pilar:"Kasih Tau Gus'e",kategori_konten:'Video'},
      {id:'TPL-002',nama:'Sidak',detail_brief:'Opening lokasi, temuan, konfirmasi, tindak lanjut.',tujuan_konten:'Menyampaikan pengawasan dan tindak lanjut.',konten_pilar:"Sidak Gus'e",kategori_konten:'Video'},
      {id:'TPL-003',nama:'Berita',detail_brief:'Tulis 5W1H, kutipan narasumber, dampak bagi masyarakat.',tujuan_konten:'Menyampaikan informasi pemerintahan.',konten_pilar:"Kabar Gus'e",kategori_konten:'Single Post'},
      {id:'TPL-004',nama:'Live',detail_brief:'Rundown, cue host, daftar narasumber, CTA interaksi.',tujuan_konten:'Memberikan akses siaran langsung.',konten_pilar:'Live',kategori_konten:'Live'},
      {id:'TPL-005',nama:'Infografis',detail_brief:'Ringkas data utama, sumber data, hierarki informasi, CTA.',tujuan_konten:'Menyederhanakan informasi kompleks.',konten_pilar:'Jember Stats',kategori_konten:'Carousel'},
      {id:'TPL-006',nama:'Tindak Lanjut Aduan',detail_brief:'Tampilkan aduan awal, kondisi setelah penanganan, konfirmasi unit terkait, dan dampak bagi warga.',tujuan_konten:'Menyampaikan bahwa aduan masyarakat telah ditindaklanjuti.',konten_pilar:'Tindak Lanjut',kategori_konten:'Video'}
    ],
    htmlDocuments:[
      {id:'HTM-001',judul:'Contoh Analisa Media',tanggal:'2026-07-27',nama_file:'contoh-analisa.html',html_content:'<main style="font-family:Arial;padding:24px"><h1>Contoh Analisa Media</h1><p>File HTML yang diunggah analis akan tampil penuh di area preview.</p></main>',created_by:'Dina Analis',created_at:'2026-07-27T10:00:00Z'}
    ],
    contentLinks:[],
    insightSnapshots:[],
    footages:[
      {id:'FTG-001',tanggal:'2026-08-01',judul:'Footage Home Care Patrang',link_gdrive:'https://drive.google.com/drive/folders/contoh',keterangan:'Folder footage hasil pengambilan gambar untuk kebutuhan editing.',brief_id:'BRF-001',created_by:'Farhan',created_by_id:'ACC-001',created_at:'2026-08-01T08:00:00Z',updated_at:'2026-08-01T08:00:00Z'}
    ],
    notifications:[
      {id:'NOT-001',title:'Deadline hari ini',message:'2 tugas memiliki deadline hari ini.',created_at:new Date().toISOString(),read:false},
      {id:'NOT-002',title:'Brief menunggu review',message:'Infografis Jadwal Grand Carnival JFC perlu direview.',created_at:new Date(Date.now()-3600000).toISOString(),read:false}
    ],
    activity:[
      {id:'LOG-001',action:'LOGIN',entity:'AKUN',entity_id:'ACC-001',user:'Farhan',detail:'Login ke aplikasi',created_at:'2026-07-25T02:05:00Z'},
      {id:'LOG-002',action:'EDIT',entity:'BRIEF',entity_id:'BRF-003',user:'Farhan',detail:'Mengubah status menjadi Review',created_at:'2026-07-24T05:00:00Z'}
    ],
    versions:[
      {id:'VER-001',brief_id:'BRF-003',edited_by:'Farhan',edited_at:'2026-07-24T05:00:00Z',changes:'status: Planning → Review'}
    ]
  });
  const load=()=>{let db;try{db=JSON.parse(localStorage.getItem(KEY))}catch{}if(!db){db=seed();save(db)}db.htmlDocuments=db.htmlDocuments||[];db.footages=db.footages||[];db.accounts=(db.accounts||[]).map(a=>({...a,whatsapp:a.whatsapp||''}));return db};
  const save=db=>localStorage.setItem(KEY,JSON.stringify(db));
  const log=(db,user,action,entity,id,detail)=>db.activity.unshift({id:Utils.id('LOG'),action,entity,entity_id:id,user:user?.nama||user||'System',detail,created_at:Utils.isoNow()});
  const auth=(username,password)=>{const db=load();const u=db.accounts.find(x=>x.username===username&&x.password===password);if(!u)throw new Error('Username atau password salah');return {token:'LOCAL-'+Utils.id('TOKEN'),user:{id:u.id,nama:u.nama,username:u.username,role:u.role}}};
  const bootstrap=user=>{const db=load(),same=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase(),attachLinks=b=>({...b,publication_links:(db.contentLinks||[]).filter(x=>String(x.brief_id)===String(b.id)&&!x.archived).map(x=>({id:x.id||'',platform:x.platform||'',account_label:x.account_label||'',url:x.url||'',content_id:x.content_id||'',content_type:x.content_type||''}))});const allBriefs=(db.briefs||[]).map(attachLinks),myTasks=(db.tasks||[]).filter(x=>same(x.petugas,user.nama)),myTaskBriefIds=new Set(myTasks.map(t=>String(t.brief_id||'')).filter(Boolean)),myBriefs=allBriefs.filter(b=>(b.petugas||[]).some(name=>same(name,user.nama))||myTaskBriefIds.has(String(b.id)));const tasks=user.role==='STAF'?myTasks:db.tasks;const briefs=user.role==='STAF'?myBriefs:allBriefs;return {...db,tasks,briefs,myTasks,myBriefs,accounts:user.role==='SUPERADMIN'?db.accounts:[]}};
  const completeTasksForInsight=(db,briefId)=>{let changed=0;(db.tasks||[]).forEach(t=>{if(String(t.brief_id)===String(briefId)&&t.status!=='Selesai'){t.status='Selesai';t.updated_at=Utils.isoNow();changed++}});return changed};
  const syncTasksFromBriefLocal=(db,brief,user)=>{const now=Utils.isoNow(),desired=[];(brief.jobdesk||[]).forEach(a=>(a.jobdesk||[]).forEach(job=>{job=String(job||'').trim();if(job)desired.push({petugas_id:String(a.petugas_id||''),petugas:String(a.petugas||''),jobdesk:job})}));const existing=(db.tasks||[]).filter(t=>String(t.brief_id)===String(brief.id)),used=new Set(),sameJob=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase(),samePerson=(task,item)=>(item.petugas_id&&String(task.petugas_id||'')===String(item.petugas_id))||(!item.petugas_id&&String(task.petugas||'').trim().toLowerCase()===String(item.petugas||'').trim().toLowerCase());desired.forEach(item=>{let task=existing.find(t=>!used.has(t.id)&&sameJob(t.jobdesk,item.jobdesk)&&samePerson(t,item));if(!task)task=existing.find(t=>!used.has(t.id)&&sameJob(t.jobdesk,item.jobdesk));if(task){used.add(task.id);Object.assign(task,{brief_id:brief.id,judul_tugas:`${brief.judul} - ${item.jobdesk}`,petugas:item.petugas,petugas_id:item.petugas_id||task.petugas_id||'',jobdesk:item.jobdesk,deadline:brief.deadline,archived:!!brief.archived,archived_at:brief.archived?(task.archived_at||now):'',archived_by:brief.archived?(task.archived_by||user.nama):'',updated_at:now});}else{const created={id:Utils.id('TSK'),brief_id:brief.id,judul_tugas:`${brief.judul} - ${item.jobdesk}`,petugas:item.petugas,petugas_id:item.petugas_id||'',jobdesk:item.jobdesk,deadline:brief.deadline,prioritas:'Tinggi',status:brief.status==='Insight'?'Selesai':'Belum mulai',catatan:'Dibuat otomatis dari brief.',created_by:user.nama,created_at:now,updated_at:now,archived:!!brief.archived,archived_at:brief.archived?now:'',archived_by:brief.archived?user.nama:''};db.tasks.unshift(created);used.add(created.id)}});existing.filter(t=>!used.has(t.id)).forEach(t=>{t.archived=true;t.archived_at=t.archived_at||now;t.archived_by=t.archived_by||user.nama;t.updated_at=now});};
  const saveBrief=(payload,user)=>{const db=load();const rec={...payload},publicationLinks=Array.isArray(rec._publication_links)?rec._publication_links:null;delete rec._primary_link;delete rec._publication_links;delete rec._request_id;delete rec._is_new;delete rec._expected_updated_at;const old=db.briefs.find(x=>x.id===rec.id);if(old){const previousStatus=old.status;const changes=Object.keys(rec).filter(k=>JSON.stringify(old[k])!==JSON.stringify(rec[k])).map(k=>`${k}: ${JSON.stringify(old[k])} → ${JSON.stringify(rec[k])}`).join('; ');Object.assign(old,rec,{updated_at:Utils.isoNow()});syncTasksFromBriefLocal(db,old,user);log(db,user,'EDIT','BRIEF',rec.id,changes||'Update brief');if(rec.status==='Insight'&&previousStatus!=='Insight')completeTasksForInsight(db,rec.id);}else{rec.id=rec.id||Utils.id('BRF');rec.created_at=Utils.isoNow();rec.updated_at=rec.created_at;db.briefs.unshift(rec);syncTasksFromBriefLocal(db,rec,user);log(db,user,'ADD','BRIEF',rec.id,`Membuat brief ${rec.judul}`);}if(publicationLinks!==null){db.contentLinks=db.contentLinks||[];const current=db.contentLinks.filter(x=>String(x.brief_id)===String(rec.id));const seen=new Set();publicationLinks.forEach(x=>{const url=String(x.url||'').trim();if(!url)return;let link=current.find(y=>String(y.id||'')===String(x.id||''))||current.find(y=>String(y.url||'')===url);if(link)Object.assign(link,x,{brief_id:rec.id,archived:false,updated_at:Utils.isoNow()});else{link={...x,id:x.id||Utils.id('LNK'),brief_id:rec.id,created_at:Utils.isoNow(),updated_at:Utils.isoNow(),archived:false};db.contentLinks.push(link)}seen.add(String(link.id));});current.forEach(x=>{if(!seen.has(String(x.id)))x.archived=true});rec.publication_links=publicationLinks;}save(db);return rec};
  const genericSave=(collection,rec,user,entity)=>{const db=load();const list=db[collection];const old=list.find(x=>x.id===rec.id);if(old){Object.assign(old,rec);log(db,user,'EDIT',entity,rec.id,`Memperbarui ${entity.toLowerCase()}`)}else{rec.id=rec.id||Utils.id(entity.slice(0,3));list.unshift(rec);log(db,user,'ADD',entity,rec.id,`Menambah ${entity.toLowerCase()}`)}save(db);return rec};
  const genericDelete=(collection,id,user,entity)=>{const db=load();db[collection]=db[collection].filter(x=>x.id!==id);log(db,user,'DELETE',entity,id,`Menghapus ${entity.toLowerCase()}`);save(db);return true};
  const updateField=(collection,id,field,value,user,entity)=>{const db=load();const rec=db[collection].find(x=>x.id===id);if(!rec)throw new Error('Data tidak ditemukan');const before=rec[field];rec[field]=value;if(entity==='BRIEF'){if(field==='status'&&value==='Insight'&&before!=='Insight'){const total=completeTasksForInsight(db,id);}}log(db,user,'EDIT',entity,id,`${field}: ${before} → ${value}`);save(db);return rec};
  const patchHotIssue=(payload,user)=>{const db=load(),id=String(payload.id||''),rec=(db.hotIssues||[]).find(x=>String(x.id)===id);if(!rec)throw new Error('Hot Issue tidak ditemukan');const changes=payload.changes&&typeof payload.changes==='object'?payload.changes:{};Object.assign(rec,changes,{updated_at:Utils.isoNow()});log(db,user,'EDIT','HOT ISSUE',id,'Memperbarui field: '+Object.keys(changes).join(', '));save(db);return rec};
  const reset=()=>{localStorage.removeItem(KEY);return load()};
  return {load,save,seed,auth,bootstrap,saveBrief,genericSave,genericDelete,updateField,patchHotIssue,reset};
})();

/* ================================================================
   API MODULE
================================================================ */
const API = (() => {
  const WRITE_ACTIONS=new Set(['saveBrief','saveTask','saveFootage','saveHotIssue','bulkImportHotIssues','refreshHotIssueDaily','patchHotIssue','startHotIssueComplaint','finalizeHotIssueComplaint','cancelHotIssueComplaint','saveMeeting','saveHtmlDocument','saveAccount','saveAccountPermissions','saveTemplate','saveSystemSettings','saveGeminiSettings','saveInsightSnapshot','saveCommentCapture','analyzeCommentCapture','markBriefWhatsAppSent','setBriefArchive','setTaskArchive','updateBriefField','updateTaskField','quickUpdateBriefField','quickUpdateTaskField','deleteBrief','deleteTask','deleteFootage','deleteHotIssue','deleteMeeting','deleteHtmlDocument','deleteAccount','deleteTemplate']);
  // v1.22.6: JSONP baca + cascade Brief→Tugas + reassignment tanpa reset progress.
  // JSONP memanfaatkan doGet + <script>, sehingga tidak terkena CORS Fetch dan tidak
  // perlu menunggu fallback iframe. Operasi tulis tetap melalui POST/iframe agar GET
  // tidak dipakai untuk mutasi data.
  const JSONP_READ_ACTIONS=new Set(['healthCheck','healthRelationIssues','getSystemSettings','getWorkspaceLite','getReferencePack','getCoreIndexV122','getModuleIndexV122','getSyncChangesV122','getCalendarWindowV123','getBriefDetail','getTaskDetail','getHotIssueDetail','getHotIssueAiStatuses','getPublicationLinks','getBriefInsight','getInsightTracker','getFootages','getAiStudioData','getIntegrationStatus','listBackups','getErrorLogs','getBriefHistory','getBriefPage','getTaskPage','getCommentIntelligence','getHtmlDocumentContent','verifyHtmlDocumentSave','getInsightScreenshotAnalysis','getInsightAuditExport','getLazyModule','publicCalendar','fetchMetadata','verifySimpleCrudBatch','getMeetingIndexV1306','getMeetingDetail']);
  const JSONP_MAX_URL=7200;
  const transportStats=new Map();
  const markTransport=(action,type,started,ok=true)=>{transportStats.set(String(action||''),{type:String(type||''),ms:Math.max(0,Math.round(performance.now()-started)),ok:!!ok,at:Date.now()})};
  const getLastTransport=action=>transportStats.get(String(action||''))||null;
  // Pengaturan bersifat idempoten: bila respons iframe terlambat, aman dikirim ulang lewat Fetch.
  const SAFE_RETRY_WRITE_ACTIONS=new Set(['saveGeminiSettings','saveSystemSettings','saveCommentCapture']);
  const ID_PREFIX={saveBrief:'BRF',saveTask:'TSK',saveFootage:'FTG',saveHotIssue:'HOT',saveMeeting:'RPT',saveHtmlDocument:'HTML',saveAccount:'ACC',saveTemplate:'TPL'};
  const prepareWritePayload=(action,payload)=>{
    if(!WRITE_ACTIONS.has(action))return payload||{};
    const p=JSON.parse(JSON.stringify(payload||{}));
    const requestId=String(p._request_id||p.record?._request_id||Utils.id('REQ'));
    p._request_id=requestId;
    if(p.record){
      p.record._request_id=requestId;
      if(!p.record.id&&ID_PREFIX[action])p.record.id=Utils.id(ID_PREFIX[action]);
    }
    return p;
  };
  const isDemo=()=>!Config.data.apiUrl;
  const prefersIframeTransport=()=>/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:[?#]|$)/i.test(String(Config.data.apiUrl||''));
  const isSessionError=err=>/sesi (?:berakhir|tidak ditemukan)|silakan login kembali/i.test(String(err?.message||err||''));
  const tagSessionError=err=>{if(err&&typeof err==='object')err.code='SESSION_EXPIRED';return err};
  const signalSessionExpired=(err,options={})=>{if(!isSessionError(err))return false;tagSessionError(err);if(!options.silentSessionExpiry)setTimeout(()=>{try{Auth.expire?.('Sesi login berakhir. Silakan masuk kembali.')}catch{}},0);return true};
  async function call(action,payload={},options={}){
    payload=prepareWritePayload(action,payload);
    if(isDemo())return localCall(action,payload);
    const queueOnNetworkError=async err=>{
      const networkish=!navigator.onLine||/timeout|koneksi|network|failed to fetch|menghubungi|load failed/i.test(String(err?.message||''));
      if(networkish&&!options.skipQueue&&typeof OfflineQueue!=='undefined'&&OfflineQueue.canQueue(action)){
        return OfflineQueue.enqueue(action,payload,err);
      }
      throw err;
    };
    const fetchCall=async()=>{
      const started=performance.now(),body={action,payload,token:Auth.session?.token||''};
      const controller=typeof AbortController!=='undefined'?new AbortController():null;
      const timeoutMs=Math.max(3000,Number(options.fetchTimeoutMs||12000));
      const timer=controller?setTimeout(()=>controller.abort(),timeoutMs):null;
      let res;
      try{
        res=await fetch(Config.data.apiUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),redirect:'follow',signal:controller?.signal});
      }catch(err){
        markTransport(action,'fetch',started,false);
        if(err?.name==='AbortError')throw new Error('Fetch ke Google Apps Script timeout setelah '+Math.round(timeoutMs/1000)+' detik.');
        throw new Error('Fetch ke Google Apps Script gagal: '+err.message);
      }finally{if(timer)clearTimeout(timer)}
      const responseText=await res.text();
      let out;
      try{out=JSON.parse(responseText)}catch{markTransport(action,'fetch',started,false);throw new Error('Respons API bukan JSON. Pastikan deployment Apps Script memakai akses Anyone dan URL /exec.')}
      if(!out.ok){markTransport(action,'fetch',started,false);const err=new Error(out.error||'Terjadi kesalahan API');err.serverStack=out.stack||'';throw err}
      markTransport(action,'fetch',started,true);
      return out.data;
    };

    // v1.22.6: operasi baca ke deployment GAS /exec langsung lewat JSONP.
    // Probe health sudah lama memakai jalur ini dan terbukti kompatibel lintas-origin.
    // Bila payload terlalu panjang / JSONP gagal, baru gunakan iframe POST sebagai fallback.
    if(location.protocol!=='file:'&&prefersIframeTransport()&&JSONP_READ_ACTIONS.has(action)){
      const jsonpTimeout=Math.max(2500,Number(options.jsonpTimeoutMs||(options.fastFail?4500:8000)));
      try{return await jsonpCall(action,payload,jsonpTimeout,options)}catch(jsonpErr){
        if(signalSessionExpired(jsonpErr,options))throw jsonpErr;
        // Background/delta sync harus gagal cepat: cache tetap dipakai dan retry dilakukan
        // pada siklus berikutnya. Jangan menahan UI 10-20 detik dengan fallback iframe.
        if(options.fastFail)throw jsonpErr;
        // Tidak mencoba Fetch setelah JSONP karena pada GitHub Pages + Apps Script
        // Fetch dapat menambah tunggu akibat CORS/redirect.
      }
    }

    // Form + iframe tetap menjadi transport kompatibilitas untuk operasi tulis
    // dan payload baca yang terlalu besar untuk URL JSONP.
    if(location.protocol==='file:'||prefersIframeTransport()){
      try{
        const timeoutMs=action==='saveHtmlDocument'?120000:action==='analyzeCommentCapture'?90000:action==='bulkImportHotIssues'?60000:action==='refreshHotIssueDaily'?90000:['saveInsightSnapshot','saveCommentCapture'].includes(action)?60000:['loginFast','loginTurbo','loginSimple'].includes(action)?18000:action==='getCoreDataSimple'?45000:action==='getModuleDataSimple'||action==='getVerifiedModuleIndexV1315'?45000:SAFE_RETRY_WRITE_ACTIONS.has(action)?22000:WRITE_ACTIONS.has(action)?15000:JSONP_READ_ACTIONS.has(action)?12000:20000;return await iframeCall(action,payload,timeoutMs);
      }catch(iframeErr){
        if(signalSessionExpired(iframeErr,options))throw iframeErr;
        if(location.protocol==='file:')return queueOnNetworkError(iframeErr);
        // Jangan mengulang operasi tulis lewat transport kedua. Request pertama bisa saja
        // sudah tersimpan di server meskipun respons iframe terlambat; retry berisiko ganda.
        if(WRITE_ACTIONS.has(action)){
          if(!navigator.onLine)return queueOnNetworkError(iframeErr);
          // Penyimpanan pengaturan bersifat idempoten. Mengirim konfigurasi yang sama
          // lewat Fetch tidak membuat data ganda, sehingga aman menjadi jalur cadangan.
          if(SAFE_RETRY_WRITE_ACTIONS.has(action)){
            try{return await fetchCall()}
            catch(fetchErr){
              if(signalSessionExpired(fetchErr,options))throw fetchErr;
              throw new Error('Gagal menyimpan pengaturan. Iframe: '+iframeErr.message+' Fetch: '+fetchErr.message);
            }
          }
          // Brief memakai ID tetap dan idempotency key. Jika respons terlambat,
          // verifikasi hasil yang sudah tersimpan tanpa mengirim ulang operasi tulis.
          if(action==='saveBrief'&&payload?.record?.id){
            for(let attempt=0;attempt<3;attempt++){
              if(attempt)await new Promise(r=>setTimeout(r,900));
              try{
                const verified=await iframeCall('verifyBriefSave',{record:payload.record},7000);
                if(verified?.saved&&verified.record){verified.record._verified_after_timeout=true;return verified.record}
              }catch(_e){}
            }
          }
          if(action==='saveHtmlDocument'&&payload?.record?.id){
            for(let attempt=0;attempt<4;attempt++){
              if(attempt)await new Promise(r=>setTimeout(r,1200));
              try{
                const verified=await iframeCall('verifyHtmlDocumentSave',{record:{id:payload.record.id,content_sha256:payload.record.content_sha256||''}},10000);
                if(verified?.saved&&verified.record){verified.record._verified_after_timeout=true;return verified.record}
              }catch(_e){}
            }
          }
          throw new Error('Respons penyimpanan terlambat dan hasil belum dapat diverifikasi. Jangan klik Simpan ulang; muat ulang data setelah beberapa detik. '+iframeErr.message);
        }
        if(JSONP_READ_ACTIONS.has(action)){
          return queueOnNetworkError(new Error('Gagal menghubungi Google Apps Script melalui JSONP maupun iframe. '+iframeErr.message));
        }
        try{
          return await fetchCall();
        }catch(fetchErr){
          if(signalSessionExpired(fetchErr,options))throw fetchErr;
          const detail=`Iframe: ${iframeErr.message}. Fetch: ${fetchErr.message}`;
          return queueOnNetworkError(new Error('Gagal menghubungi Google Apps Script. Pastikan Web App diterapkan sebagai versi baru, Execute as Me, dan akses Anyone. '+detail));
        }
      }
    }
    try{return await fetchCall()}catch(err){if(signalSessionExpired(err,options))throw err;return queueOnNetworkError(err)}
  }
  function iframeCall(action,payload={},timeoutMs=25000){
    const started=performance.now();
    return new Promise((resolve,reject)=>{
      // Gunakan channel kuat agar callback dapat divalidasi walaupun Apps Script
      // membungkus HtmlService di iframe sandbox internal Google.
      const randomPart=(window.crypto&&typeof crypto.randomUUID==='function')
        ? crypto.randomUUID()
        : Utils.id('CH');
      const channel='GOVCMS_'+randomPart;
      const frame=document.createElement('iframe');
      const form=document.createElement('form');
      const name='frame_'+channel.replace(/[^A-Za-z0-9_-]/g,'_');

      frame.name=name;
      frame.style.display='none';
      frame.setAttribute('aria-hidden','true');

      form.method='POST';
      form.action=Config.data.apiUrl;
      form.target=name;
      form.acceptCharset='UTF-8';
      form.style.display='none';

      const input=document.createElement('input');
      input.type='hidden';
      input.name='request';
      input.value=JSON.stringify({
        action,
        payload,
        token:Auth.session?.token||'',
        transport:'iframe',
        channel
      });
      form.appendChild(input);

      document.body.append(frame,form);

      let done=false,timer,loadCount=0;
      frame.addEventListener('load',()=>{loadCount++});

      const clean=()=>{
        clearTimeout(timer);
        window.removeEventListener('message',listener);
        try{form.remove()}catch(_){}
        try{frame.remove()}catch(_){}
      };

      const finishError=err=>{
        markTransport(action,'iframe',started,false);
        reject(err);
      };

      const originAllowed=origin=>{
        const value=String(origin||'');
        // Apps Script HtmlService dapat berasal dari script.google.com,
        // script.googleusercontent.com, subdomain sandbox, atau origin "null".
        if(!value||value==='null')return true;
        return /^https:\/\/script\.google\.com$/i.test(value)
          || /^https:\/\/(?:[^./]+\.)*script\.googleusercontent\.com$/i.test(value);
      };

      const listener=e=>{
        const d=e.data;
        // Jangan memakai e.source===frame.contentWindow.
        // HtmlService Apps Script dapat mengirim dari iframe sandbox anak,
        // sehingga WindowProxy sumber berbeda dari iframe form target.
        if(!d||d.govcmsChannel!==channel)return;
        if(!originAllowed(e.origin))return;

        done=true;
        clean();

        if(d.response?.ok){
          markTransport(action,'iframe',started,true);
          resolve(d.response.data);
        }else{
          const err=new Error(d.response?.error||'Terjadi kesalahan API');
          err.serverStack=d.response?.stack||'';
          finishError(err);
        }
      };

      window.addEventListener('message',listener);

      timer=setTimeout(()=>{
        if(done)return;
        done=true;
        clean();
        finishError(new Error(
          'Koneksi Apps Script timeout'+
          (loadCount?` setelah iframe memuat ${loadCount}x; callback server tidak diterima.`:'.')
        ));
      },timeoutMs);

      try{
        form.submit();
      }catch(err){
        if(done)return;
        done=true;
        clean();
        finishError(new Error('Gagal mengirim request ke Apps Script: '+String(err?.message||err)));
      }
    });
  }
  const BRIEF_WRITE_KEY='MWG_BRIEF_WRITES_V196';
  let briefFlushRunning=false,briefFlushTimer=0,briefSyncInitialized=false;
  const briefQueueLoad=()=>{try{const rows=JSON.parse(localStorage.getItem(BRIEF_WRITE_KEY)||'[]');return Array.isArray(rows)?rows:[]}catch{return []}};
  const briefQueueSave=rows=>{try{localStorage.setItem(BRIEF_WRITE_KEY,JSON.stringify((rows||[]).slice(-30)))}catch{}};
  const briefQueueRemove=id=>briefQueueSave(briefQueueLoad().filter(x=>x.id!==id));
  const briefRetryDelay=attempts=>Math.min(120000,Math.max(2500,Math.pow(2,Math.max(0,attempts-1))*2500));
  function scheduleBriefFlush(delay=40){clearTimeout(briefFlushTimer);briefFlushTimer=setTimeout(flushBriefWrites,delay)}
  function cleanBriefForStore(record){const rec=JSON.parse(JSON.stringify(record||{}));['_request_id','_expected_updated_at','_is_new','_publication_links','_primary_link'].forEach(k=>delete rec[k]);return rec}
  function mergeBriefSyncResult(saved,item,verified=false){
    const rec=cleanBriefForStore(saved?.record||saved||item.record);rec._sync_pending=false;rec._sync_error='';
    if(rec.id&&typeof Store!=='undefined'){
      const idx=(Store.briefs||[]).findIndex(x=>String(x.id)===String(rec.id));
      if(idx>=0)Store.briefs[idx]={...Store.briefs[idx],...rec};else Store.briefs.unshift(rec);
      Store.rebuildIndexes?.();if((saved?._revision||saved?.record?._revision)&&Store)Store.revision=saved._revision||saved.record._revision;
      Store.persistCache?.().catch(()=>{});
      if(location.hash==='#briefs')App.navigate?.('briefs',false);
    }
    if(item?.notify_success!==false&&typeof Utils!=='undefined')Utils.toast(verified?'Brief tersimpan dan terverifikasi':'Brief sudah tersimpan di Spreadsheet','success');
    return rec
  }
  function rollbackBriefWrite(item,message){
    if(typeof Store!=='undefined'){
      const id=String(item?.record?.id||'');const idx=(Store.briefs||[]).findIndex(x=>String(x.id)===id);
      if(item?.previous){const prev=cleanBriefForStore(item.previous);prev._sync_pending=false;prev._sync_error=message||'';if(idx>=0)Store.briefs[idx]=prev;else Store.briefs.unshift(prev)}
      else if(idx>=0)Store.briefs.splice(idx,1);
      Store.rebuildIndexes?.();Store.persistCache?.().catch(()=>{});if(location.hash==='#briefs')App.navigate?.('briefs',false)
    }
  }
  async function verifyBriefWrite(item){
    try{const out=await iframeCall('verifyBriefSave',{record:item.record},15000);return out?.saved?out:null}catch{return null}
  }
  async function flushBriefWrites(){
    if(briefFlushRunning||isDemo()||!navigator.onLine||!Auth.session?.token)return;
    const now=Date.now(),userId=String(Auth.session?.user?.id||Auth.session?.user?.username||'');
    let rows=briefQueueLoad().filter(x=>now-Number(x.created_at||0)<604800000);briefQueueSave(rows);
    const item=rows.find(x=>(!x.user_id||String(x.user_id)===userId)&&Number(x.next_retry_at||0)<=now);if(!item)return;
    briefFlushRunning=true;
    try{
      const saved=await iframeCall('saveBrief',{record:item.record,_request_id:item.request_id},60000);
      briefQueueRemove(item.id);mergeBriefSyncResult(saved,item,false)
    }catch(err){
      const verified=await verifyBriefWrite(item);
      if(verified){briefQueueRemove(item.id);mergeBriefSyncResult(verified.record||item.record,item,true)}
      else{
        const msg=String(err?.message||'Sinkronisasi Brief gagal');
        const transient=/timeout|koneksi|network|failed to fetch|load failed|sedang diproses/i.test(msg)||!navigator.onLine;
        const current=briefQueueLoad(),idx=current.findIndex(x=>x.id===item.id);
        if(idx>=0){
          current[idx].attempts=Number(current[idx].attempts||0)+1;current[idx].last_error=msg;
          current[idx].next_retry_at=Date.now()+briefRetryDelay(current[idx].attempts);briefQueueSave(current);
          const briefId=String(current[idx].record?.id||'');const local=(Store.briefs||[]).find(x=>String(x.id)===briefId);if(local){local._sync_pending=true;local._sync_error=msg;Store.persistCache?.().catch(()=>{})}
          if(!transient){briefQueueRemove(item.id);rollbackBriefWrite(item,msg);Utils.toast('Brief gagal disimpan: '+msg,'error')}
          else if(current[idx].attempts===2)Utils.toast('Brief tetap tersimpan di perangkat dan sinkronisasi server dilanjutkan otomatis.','warning')
        }
      }
    }finally{
      briefFlushRunning=false;const remain=briefQueueLoad();
      if(remain.length){const next=Math.min(...remain.map(x=>Math.max(500,Number(x.next_retry_at||0)-Date.now())));scheduleBriefFlush(next)}
    }
  }
  function saveBriefWriteBehind(record,previous=null){
    const payload=prepareWritePayload('saveBrief',{record});
    if(isDemo())return Promise.resolve(localCall('saveBrief',payload));
    const now=Date.now(),item={id:Utils.id('BW'),request_id:String(payload._request_id||payload.record?._request_id||''),user_id:String(Auth.session?.user?.id||Auth.session?.user?.username||''),record:payload.record,previous:previous?cleanBriefForStore(previous):null,created_at:now,attempts:0,next_retry_at:now,notify_success:true};
    const rows=briefQueueLoad();rows.push(item);briefQueueSave(rows);if(navigator.onLine)scheduleBriefFlush(20);
    return Promise.resolve({...cleanBriefForStore(payload.record),_sync_pending:true,_queued:true,updated_at:Utils.isoNow()})
  }
  function retryBriefWrites(){scheduleBriefFlush(30)}
  function initBriefSync(){
    if(briefSyncInitialized)return;briefSyncInitialized=true;
    window.addEventListener('online',()=>scheduleBriefFlush(50));document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleBriefFlush(80)});
    setInterval(()=>{if(briefQueueLoad().length)scheduleBriefFlush(10)},20000);scheduleBriefFlush(700)
  }
  const FAST_WRITE_KEY='MWG_FAST_WRITES_V195';
  let fastFlushRunning=false,fastFlushTimer=0,fastSyncInitialized=false;
  const fastQueueLoad=()=>{try{const rows=JSON.parse(localStorage.getItem(FAST_WRITE_KEY)||'[]');return Array.isArray(rows)?rows:[]}catch{return []}};
  const fastQueueSave=rows=>{try{localStorage.setItem(FAST_WRITE_KEY,JSON.stringify((rows||[]).slice(-60)))}catch{}};
  const fastEntityKey=(action,payload)=>[action,String(payload?.id||payload?.record?.id||''),String(payload?.field||'')].join('|');
  const fastQueueRemove=id=>fastQueueSave(fastQueueLoad().filter(x=>x.id!==id));
  const fastQueueUpsert=item=>{
    const rows=fastQueueLoad().filter(x=>x.entity_key!==item.entity_key);
    rows.push(item);fastQueueSave(rows);return item;
  };
  const fastRetryDelay=attempts=>Math.min(60000,Math.max(1800,Math.pow(2,Math.max(0,attempts-1))*1800));
  function scheduleFastFlush(delay=80){clearTimeout(fastFlushTimer);fastFlushTimer=setTimeout(flushFastWrites,delay)}
  async function verifyFastWrite(item){
    try{
      const out=await iframeCall('verifyQuickField',{id:item.payload.id,field:item.payload.field,value:item.payload.value,sheet:item.action==='quickUpdateBriefField'?'BRIEF':'TUGAS'},15000);
      return !!out?.matched;
    }catch{return false}
  }
  async function flushFastWrites(){
    if(fastFlushRunning||isDemo()||!navigator.onLine||!Auth.session?.token)return;
    const now=Date.now();
    let rows=fastQueueLoad().filter(x=>now-Number(x.created_at||0)<172800000);
    fastQueueSave(rows);
    const currentUser=String(Auth.session?.user?.id||Auth.session?.user?.username||'');
    const item=rows.find(x=>(!x.user_id||String(x.user_id)===currentUser)&&Number(x.next_retry_at||0)<=now);
    if(!item)return;
    fastFlushRunning=true;
    try{
      await iframeCall(item.action,item.payload,45000);
      fastQueueRemove(item.id);
    }catch(err){
      const verified=await verifyFastWrite(item);
      if(verified){
        fastQueueRemove(item.id);
      }else{
        const current=fastQueueLoad();
        const idx=current.findIndex(x=>x.id===item.id);
        if(idx>=0){
          current[idx].attempts=Number(current[idx].attempts||0)+1;
          current[idx].last_error=String(err?.message||'Sinkronisasi gagal');
          current[idx].next_retry_at=Date.now()+fastRetryDelay(current[idx].attempts);
          fastQueueSave(current);
          if(current[idx].attempts===3&&typeof Utils!=='undefined')Utils.toast('Perubahan kalender tersimpan di perangkat dan masih dicoba ke server.','warning');
        }
      }
    }finally{
      fastFlushRunning=false;
      const remain=fastQueueLoad();
      if(remain.length){const next=Math.min(...remain.map(x=>Math.max(200,Number(x.next_retry_at||0)-Date.now())));scheduleFastFlush(next)}
    }
  }
  function fastWrite(action,payload={}){
    payload=prepareWritePayload(action,payload);
    if(isDemo())return localCall(action,payload);
    const now=Date.now();
    payload.client_ts=now;
    const item={id:Utils.id('FW'),user_id:String(Auth.session?.user?.id||Auth.session?.user?.username||''),entity_key:fastEntityKey(action,payload),action,payload,created_at:now,attempts:0,next_retry_at:now};
    fastQueueUpsert(item);
    if(navigator.onLine)scheduleFastFlush(20);
    return Promise.resolve({queued:true,pending:!navigator.onLine,fast:true,id:payload.id||payload.record?.id||'',updated_at:Utils.isoNow()});
  }
  function retryFastWrites(){scheduleFastFlush(30)}
  function initFastSync(){
    if(fastSyncInitialized)return;fastSyncInitialized=true;
    window.addEventListener('online',()=>scheduleFastFlush(50));
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleFastFlush(80)});
    setInterval(()=>{if(fastQueueLoad().length)scheduleFastFlush(10)},30000);
    scheduleFastFlush(500);
  }
  const MUTATION_WRITE_KEY='MWG_MUTATION_WRITES_V197';
  const MUTATION_MAX_CONCURRENT=3;
  let mutationFlushTimer=0,mutationSyncInitialized=false,mutationActiveCount=0;
  const mutationActiveIds=new Set();
  const MUTATION_DEFAULTS={
    saveTask:{collection:'tasks',operation:'save',route:'tasks'},deleteTask:{collection:'tasks',operation:'delete',route:'tasks'},setTaskArchive:{collection:'tasks',operation:'field',route:'tasks'},updateTaskField:{collection:'tasks',operation:'field',route:'tasks'},
    saveHotIssue:{collection:'hotIssues',operation:'save',route:'hotissues'},patchHotIssue:{collection:'hotIssues',operation:'patch',route:'hotissues'},deleteHotIssue:{collection:'hotIssues',operation:'delete',route:'hotissues'},
    saveMeeting:{collection:'meetings',operation:'save',route:'meetings'},deleteMeeting:{collection:'meetings',operation:'delete',route:'meetings'},
    saveFootage:{collection:'footages',operation:'save',route:'footages'},deleteFootage:{collection:'footages',operation:'delete',route:'footages'},
    saveAccount:{collection:'accounts',operation:'save',route:'accounts'},deleteAccount:{collection:'accounts',operation:'delete',route:'accounts'},
    saveTemplate:{collection:'templates',operation:'save',route:'templates'},deleteTemplate:{collection:'templates',operation:'delete',route:'templates'},
    deleteHtmlDocument:{collection:'htmlDocuments',operation:'delete',route:'htmlfiles'},
    saveInsightSnapshot:{route:'insights',operation:'snapshot'},
    deleteBrief:{collection:'briefs',operation:'delete',route:'briefs'},setBriefArchive:{collection:'briefs',operation:'field',route:'briefs'},updateBriefField:{collection:'briefs',operation:'field',route:'kanban'},markBriefWhatsAppSent:{collection:'briefs',operation:'field',route:'briefs'}
  };
  const mutationQueueLoad=()=>{try{const rows=JSON.parse(localStorage.getItem(MUTATION_WRITE_KEY)||'[]');return Array.isArray(rows)?rows:[]}catch{return []}};
  const mutationQueueSave=rows=>{try{localStorage.setItem(MUTATION_WRITE_KEY,JSON.stringify((rows||[]).slice(-160)))}catch{}};
  const mutationQueueRemove=id=>mutationQueueSave(mutationQueueLoad().filter(x=>x.id!==id));
  const mutationRetryDelay=attempts=>Math.min(180000,Math.max(1800,Math.pow(2,Math.max(0,attempts-1))*1800));
  const mutationId=(action,payload)=>String(payload?.record?.id||payload?.id||payload?.brief_id||'');
  const mutationEntityKey=(action,payload)=>action==='saveInsightSnapshot'?[action,String(payload?.snapshot_id||payload?._request_id||mutationId(action,payload))].join('|'):[action,mutationId(action,payload),String(payload?.field||payload?.person||'')].join('|');
  const cloneSafe=value=>{try{return JSON.parse(JSON.stringify(value))}catch{return value}};
  function mutationQueueUpsert(item){
    const rows=mutationQueueLoad(),idx=rows.findIndex(x=>x.entity_key===item.entity_key);
    if(idx>=0){
      item.created_at=rows[idx].created_at||item.created_at;item.meta.previous=rows[idx].meta?.previous??item.meta.previous;
      // Gunakan ID antrean baru. Bila request lama sedang berjalan, hasilnya tidak boleh
      // menghapus perubahan terbaru yang baru saja dimasukkan pengguna.
      rows.splice(idx,1);rows.push(item)
    }else rows.push(item);
    mutationQueueSave(rows);return item
  }
  function scheduleMutationFlush(delay=30){clearTimeout(mutationFlushTimer);mutationFlushTimer=setTimeout(flushMutationWrites,delay)}
  function mutationOwnsTask(rec){const u=Auth.session?.user||{};return (rec?.petugas_id&&String(rec.petugas_id)===String(u.id||''))||(!rec?.petugas_id&&String(rec?.petugas||'').trim().toLowerCase()===String(u.nama||'').trim().toLowerCase())}
  function mutationMerge(collection,record){
    if(!collection||!record?.id||typeof Store==='undefined')return;
    const clean=cloneSafe(record);delete clean._expected_updated_at;delete clean._request_id;clean._sync_pending=false;clean._sync_error='';Store.mergeRows(collection,[clean]);
    if(collection==='tasks'&&Array.isArray(Store.myTasks)){Store.myTasks=Store.myTasks.filter(x=>String(x.id)!==String(clean.id));if(mutationOwnsTask(clean))Store.myTasks.unshift(clean)}
    if(collection==='briefs'&&Array.isArray(Store.myBriefs)){const idx=Store.myBriefs.findIndex(x=>String(x.id)===String(clean.id));if(idx>=0)Store.myBriefs[idx]={...Store.myBriefs[idx],...clean}}
    Store.rebuildIndexes?.()
  }
  function mutationRemove(collection,id){
    if(!collection||!id||typeof Store==='undefined')return;Store[collection]=(Store[collection]||[]).filter(x=>String(x.id)!==String(id));
    if(collection==='tasks'&&Array.isArray(Store.myTasks))Store.myTasks=Store.myTasks.filter(x=>String(x.id)!==String(id));
    if(collection==='briefs'&&Array.isArray(Store.myBriefs))Store.myBriefs=Store.myBriefs.filter(x=>String(x.id)!==String(id));Store.rebuildIndexes?.()
  }
  function mutationRender(meta){
    if(typeof App==='undefined')return;const route=String(meta?.route||'');if(!route||location.hash!==`#${route}`)return;
    if(route==='footages'&&typeof FootageModule!=='undefined')FootageModule.refreshLocal?.();else App.navigate?.(route,false)
  }
  function mutationApplyResult(item,result){
    const meta=item.meta||{};
    if(item.action==='saveInsightSnapshot'&&result?.link&&typeof InsightTracker!=='undefined'){
      InsightTracker.applyServerSnapshotResult?.(result,item.payload);Store.persistCache?.().catch(()=>{});return result.link
    }
    const record=result?.record||((result&&typeof result==='object'&&!Array.isArray(result)&&result.id)?result:null);
    if(record&&meta.collection)mutationMerge(meta.collection,record);
    if(Array.isArray(meta.related_previous)&&meta.related_collection&&result?.related_records)Store.mergeRows(meta.related_collection,result.related_records);
    Store.persistCache?.().catch(()=>{});mutationRender(meta);return record
  }
  function mutationRollback(item,message){
    const meta=item.meta||{},id=String(meta.id||mutationId(item.action,item.payload)||'');
    if(item.action==='saveInsightSnapshot'&&typeof InsightTracker!=='undefined'){
      InsightTracker.markSnapshotSyncError?.(item.payload?.link_id,message);Utils.toast(`Snapshot Insight gagal disinkronkan: ${message}`,'error');return
    }
    if(meta.operation==='delete'){if(meta.previous)mutationMerge(meta.collection,meta.previous)}
    else if(meta.previous)mutationMerge(meta.collection,meta.previous);else mutationRemove(meta.collection,id);
    if(Array.isArray(meta.related_previous)&&meta.related_collection)Store.mergeRows(meta.related_collection,meta.related_previous);
    Store.persistCache?.().catch(()=>{});mutationRender(meta);Utils.toast(`${meta.label||'Perubahan'} gagal disimpan: ${message}`,'error')
  }
  function mutationTransient(err){return !navigator.onLine||/timeout|koneksi|network|failed to fetch|load failed|sedang diproses|service invoked too many times|internal error|server error|temporarily|jalur .* sibuk/i.test(String(err?.message||err||''))}
  function mutationTimeout(action){
    if(action==='deleteHtmlDocument')return 90000;
    if(action==='saveInsightSnapshot')return 18000;
    if(action==='saveFootage'||action==='saveHotIssue'||action==='saveMeeting'||action==='saveTask'||action==='saveTemplate')return 12000;
    return 15000
  }
  async function verifyMutationWrite(item){
    try{const out=await iframeCall('verifyEntityMutation',{action:item.action,payload:item.payload},8000);if(out?.matched){mutationApplyResult(item,out);return true}return false}catch{return false}
  }
  async function processMutationItem(item){
    if(!item||mutationActiveIds.has(item.id))return;
    mutationActiveIds.add(item.id);mutationActiveCount++;
    try{
      const result=await iframeCall(item.action,item.payload,mutationTimeout(item.action));mutationQueueRemove(item.id);mutationApplyResult(item,result)
    }catch(err){
      await new Promise(r=>setTimeout(r,450));
      const verified=await verifyMutationWrite(item);
      if(verified)mutationQueueRemove(item.id);else{
        const current=mutationQueueLoad(),idx=current.findIndex(x=>x.id===item.id),msg=String(err?.message||'Sinkronisasi gagal');
        if(idx>=0){
          current[idx].attempts=Number(current[idx].attempts||0)+1;current[idx].last_error=msg;current[idx].next_retry_at=Date.now()+mutationRetryDelay(current[idx].attempts);mutationQueueSave(current);
          if(!mutationTransient(err)){mutationQueueRemove(item.id);mutationRollback(item,msg)}
          else if(current[idx].attempts===3)Utils.toast(`${item.meta?.label||'Data'} tetap tersimpan di perangkat dan sinkronisasi server dilanjutkan otomatis.`,'warning')
        }
      }
    }finally{
      mutationActiveIds.delete(item.id);mutationActiveCount=Math.max(0,mutationActiveCount-1);scheduleMutationFlush(80)
    }
  }
  function flushMutationWrites(){
    if(isDemo()||!navigator.onLine||!Auth.session?.token)return;
    const now=Date.now(),uid=String(Auth.session?.user?.id||Auth.session?.user?.username||'');
    let rows=mutationQueueLoad().filter(x=>now-Number(x.created_at||0)<1209600000);mutationQueueSave(rows);
    const slots=Math.max(0,MUTATION_MAX_CONCURRENT-mutationActiveCount);if(!slots)return;
    rows.filter(x=>(!x.user_id||String(x.user_id)===uid)&&Number(x.next_retry_at||0)<=now&&!mutationActiveIds.has(x.id)).slice(0,slots).forEach(processMutationItem)
  }
  function backgroundWrite(action,payload={},meta={}){
    payload=prepareWritePayload(action,payload);const defaults=MUTATION_DEFAULTS[action]||{},now=Date.now(),fullMeta={...defaults,...cloneSafe(meta)};fullMeta.id=String(fullMeta.id||mutationId(action,payload)||'');
    const item={id:Utils.id('MW'),entity_key:mutationEntityKey(action,payload),user_id:String(Auth.session?.user?.id||Auth.session?.user?.username||''),action,payload:cloneSafe(payload),meta:fullMeta,created_at:now,attempts:0,next_retry_at:now};
    if(isDemo()){
      Promise.resolve(localCall(action,payload)).then(result=>mutationApplyResult(item,result)).catch(err=>mutationRollback(item,String(err?.message||err)));return Promise.resolve({queued:true,local:true,id:fullMeta.id})
    }
    mutationQueueUpsert(item);if(navigator.onLine)scheduleMutationFlush(10);return Promise.resolve({queued:true,pending:!navigator.onLine,id:fullMeta.id,updated_at:Utils.isoNow()})
  }
  function reconcilePendingRows(collection,serverRows){
    const base=Array.isArray(serverRows)?serverRows.map(cloneSafe):[],map=new Map(base.filter(x=>x&&x.id).map(x=>[String(x.id),x]));
    const uid=String(Auth.session?.user?.id||Auth.session?.user?.username||'');
    mutationQueueLoad().filter(x=>(!x.user_id||String(x.user_id)===uid)&&x.meta?.collection===collection).forEach(item=>{
      const id=String(item.meta?.id||mutationId(item.action,item.payload)||'');if(!id)return;
      if(item.meta?.operation==='delete'){map.delete(id);return}
      let local=null;try{local=(Store?.[collection]||[]).find(x=>String(x.id)===id)}catch{}
      const submitted=item.payload?.record||null,record=cloneSafe(local||submitted||map.get(id)||{});
      if(record&&record.id)map.set(id,{...(map.get(id)||{}),...record,_sync_pending:true,_sync_error:item.last_error||record._sync_error||''})
    });
    return [...map.values()]
  }
  function reconcileBriefRows(serverRows){
    const map=new Map((Array.isArray(serverRows)?serverRows:[]).filter(x=>x&&x.id).map(x=>[String(x.id),cloneSafe(x)]));
    const uid=String(Auth.session?.user?.id||Auth.session?.user?.username||'');
    briefQueueLoad().filter(x=>(!x.user_id||String(x.user_id)===uid)).forEach(item=>{const rec=cleanBriefForStore(item.record);if(rec?.id)map.set(String(rec.id),{...(map.get(String(rec.id))||{}),...rec,_sync_pending:true,_sync_error:item.last_error||''})});
    return reconcilePendingRows('briefs',[...map.values()])
  }
  function retryMutationWrites(){scheduleMutationFlush(20)}
  function initMutationSync(){
    if(mutationSyncInitialized)return;mutationSyncInitialized=true;window.addEventListener('online',()=>scheduleMutationFlush(20));document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleMutationFlush(30)});setInterval(()=>{if(mutationQueueLoad().length)scheduleMutationFlush(10)},15000);scheduleMutationFlush(300)
  }

  /* ============================================================
     FOOTAGE SIMPLE SYNC v1.11.0
     - Tidak memakai antrean mutation umum.
     - JSONP GET menghindari CORS/iframe timeout untuk payload kecil.
     - Satu status saja: Menyimpan ATAU Belum tersimpan.
  ============================================================ */
  const FOOTAGE_SIMPLE_KEY='MWG_FOOTAGE_SIMPLE_V1103';
  let footageSimpleTimer=0,footageSimpleBusy=false,footageSimpleInitialized=false;
  const footageSimpleLoad=()=>{try{const rows=JSON.parse(localStorage.getItem(FOOTAGE_SIMPLE_KEY)||'[]');return Array.isArray(rows)?rows:[]}catch{return []}};
  const footageSimpleSave=rows=>{try{localStorage.setItem(FOOTAGE_SIMPLE_KEY,JSON.stringify((rows||[]).slice(-60)))}catch{}};
  const footageSimpleRemove=id=>footageSimpleSave(footageSimpleLoad().filter(x=>x.id!==id));
  function jsonpCall(action,payload={},timeoutMs=15000,options={}){
    const started=performance.now();
    return new Promise((resolve,reject)=>{
      if(isDemo()){localCall(action==='saveFootageFast'?'saveFootage':action==='deleteFootageFast'?'deleteFootage':action,payload).then(resolve,reject);return}
      const cb='MWG_JSONP_'+Utils.id('CB').replace(/[^A-Za-z0-9_$]/g,'');
      const script=document.createElement('script');let done=false,timer;
      const clean=()=>{clearTimeout(timer);try{delete window[cb]}catch{window[cb]=undefined}script.remove()};
      const fail=message=>{if(done)return;done=true;clean();markTransport(action,'jsonp',started,false);const err=message instanceof Error?message:new Error(String(message||'Koneksi JSONP gagal.'));reject(err)};
      window[cb]=response=>{if(done)return;done=true;clean();if(response?.ok){markTransport(action,'jsonp',started,true);resolve(response.data)}else{markTransport(action,'jsonp',started,false);const err=new Error(response?.error||'Permintaan gagal');err.serverStack=response?.stack||'';if(isSessionError(err))signalSessionExpired(err,options);reject(err)}};
      const url=new URL(Config.data.apiUrl);url.searchParams.set('action',action);url.searchParams.set('payload',JSON.stringify(payload||{}));url.searchParams.set('token',Auth.session?.token||'');url.searchParams.set('callback',cb);url.searchParams.set('_',String(Date.now()));
      if(url.href.length>JSONP_MAX_URL){const err=new Error('Payload JSONP terlalu panjang; memakai transport fallback.');err.code='JSONP_URL_TOO_LONG';fail(err);return}
      script.async=true;script.referrerPolicy='no-referrer';script.src=url.href;script.onerror=()=>fail(new Error('Koneksi JSONP Apps Script gagal.'));
      timer=setTimeout(()=>fail(new Error('Koneksi JSONP Apps Script timeout.')),timeoutMs);
      document.head.appendChild(script)
    })
  }
  function footageSimpleSetState(id,pending,error=''){
    const row=(Store.footages||[]).find(x=>String(x.id)===String(id));if(!row)return;
    row._sync_pending=!!pending;row._sync_error=String(error||'');Store.persistCache?.().catch(()=>{});
    if(location.hash==='#footages'&&typeof FootageModule!=='undefined')FootageModule.refreshLocal?.()
  }
  function footageSimpleMerge(record){
    if(!record?.id)return;const clean=cloneSafe(record);delete clean._request_id;delete clean._expected_updated_at;delete clean._sync_retry_op;clean._sync_pending=false;clean._sync_error='';Store.mergeRows('footages',[clean]);Store.persistCache?.().catch(()=>{});
    if(location.hash==='#footages'&&typeof FootageModule!=='undefined')FootageModule.refreshLocal?.()
  }
  function footageSimpleUpsert(item){
    const rows=footageSimpleLoad(),key=String(item.entity_key||item.id),idx=rows.findIndex(x=>String(x.entity_key||x.id)===key);
    if(idx>=0)rows.splice(idx,1);rows.push(item);footageSimpleSave(rows);scheduleFootageSimple(10);return item
  }
  function scheduleFootageSimple(delay=40){clearTimeout(footageSimpleTimer);footageSimpleTimer=setTimeout(flushFootageSimple,delay)}
  async function flushFootageSimple(){
    if(footageSimpleBusy||!navigator.onLine||!Auth.session?.token)return;const rows=footageSimpleLoad();if(!rows.length)return;
    footageSimpleBusy=true;const item=rows[0];
    try{
      const result=await jsonpCall(item.action,item.payload,15000);footageSimpleRemove(item.id);
      if(item.operation==='delete')mutationRemove('footages',item.entity_id);else footageSimpleMerge(result?.record||result);
    }catch(err){
      const message=String(err?.message||err||'Penyimpanan gagal');
      if(isSessionError(err)){scheduleFootageSimple(3000);return}
      footageSimpleRemove(item.id);
      if(item.operation==='delete'&&item.previous){const restored={...cloneSafe(item.previous),_sync_pending:false,_sync_error:'Hapus gagal',_sync_retry_op:'delete'};Store.mergeRows('footages',[restored]);Store.persistCache?.().catch(()=>{});if(location.hash==='#footages'&&typeof FootageModule!=='undefined')FootageModule.refreshLocal?.()}
      else{const row=(Store.footages||[]).find(x=>String(x.id)===String(item.entity_id));if(row){row._sync_pending=false;row._sync_error='Belum tersimpan';row._sync_retry_op='save';Store.persistCache?.().catch(()=>{});if(location.hash==='#footages'&&typeof FootageModule!=='undefined')FootageModule.refreshLocal?.()}}
      Utils.toast(`${item.operation==='delete'?'Penghapusan':'Penyimpanan'} Footage belum berhasil. Tekan Coba lagi. ${message}`,'warning');
    }finally{footageSimpleBusy=false;if(footageSimpleLoad().length)scheduleFootageSimple(250)}
  }
  function migrateLegacyFootageQueue(){
    const old=mutationQueueLoad(),foot=old.filter(x=>['saveFootage','deleteFootage'].includes(x.action));
    if(foot.length){mutationQueueSave(old.filter(x=>!['saveFootage','deleteFootage'].includes(x.action)));foot.forEach(x=>{
      const entityId=String(x.meta?.id||mutationId(x.action,x.payload)||'');if(!entityId)return;
      footageSimpleUpsert({id:Utils.id('FS'),entity_key:`${x.action}|${entityId}`,entity_id:entityId,operation:x.action==='deleteFootage'?'delete':'save',action:x.action==='deleteFootage'?'deleteFootageFast':'saveFootageFast',payload:cloneSafe(x.payload),created_at:Date.now(),attempts:0})
    })}
    ;(Store.footages||[]).forEach(r=>{if(r._sync_error&&r._sync_pending)r._sync_pending=false})
  }
  function initFootageSimpleSync(){
    if(footageSimpleInitialized)return;footageSimpleInitialized=true;migrateLegacyFootageQueue();window.addEventListener('online',()=>scheduleFootageSimple(30));document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleFootageSimple(50)});scheduleFootageSimple(120)
  }
  function saveFootageSimple(record,previous){
    initFootageSimpleSync();const payload=prepareWritePayload('saveFootage',{record:cloneSafe(record)}),entityId=String(payload.record?.id||record?.id||'');
    footageSimpleSetState(entityId,true,'');footageSimpleUpsert({id:Utils.id('FS'),entity_key:`save|${entityId}`,entity_id:entityId,operation:'save',action:'saveFootageFast',payload,previous:cloneSafe(previous),created_at:Date.now(),attempts:0});return Promise.resolve({queued:true,id:entityId})
  }
  function deleteFootageSimple(id,previous){
    initFootageSimpleSync();const payload=prepareWritePayload('deleteFootage',{id});footageSimpleUpsert({id:Utils.id('FS'),entity_key:`delete|${id}`,entity_id:String(id),operation:'delete',action:'deleteFootageFast',payload,previous:cloneSafe(previous),created_at:Date.now(),attempts:0});return Promise.resolve({queued:true,id})
  }
  function retryFootageSimple(id){
    const row=(Store.footages||[]).find(x=>String(x.id)===String(id));if(!row)return;const op=row._sync_retry_op||'save';row._sync_error='';row._sync_pending=true;delete row._sync_retry_op;
    if(op==='delete'){const previous=cloneSafe(row);mutationRemove('footages',id);deleteFootageSimple(id,previous)}else saveFootageSimple(row,row);
    Utils.toast(op==='delete'?'Mencoba menghapus Footage kembali…':'Mencoba menyimpan Footage kembali…','info')
  }
  function reconcileFootageRows(serverRows){
    const map=new Map((Array.isArray(serverRows)?serverRows:[]).filter(x=>x?.id).map(x=>[String(x.id),cloneSafe(x)]));
    footageSimpleLoad().forEach(item=>{if(item.operation==='delete'){map.delete(String(item.entity_id));return}const rec=item.payload?.record;if(rec?.id)map.set(String(rec.id),{...(map.get(String(rec.id))||{}),...cloneSafe(rec),_sync_pending:!item.last_error,_sync_error:item.last_error?'Belum tersimpan':''})});
    return [...map.values()]
  }


  /* ============================================================
     SIMPLE CRUD SYNC v1.11.0
     - Satu pola cepat untuk Brief, Tugas, Hot Issue, Rapat, Akun,
       Template, Footage, arsip, hapus, status WA, dan field cepat.
     - UI selalu optimistic/local-first; server berjalan di latar.
     - Hingga 8 perubahan dikumpulkan menjadi satu POST commit.
     - Konfirmasi dilakukan dengan satu batch JSONP ringan berbasis request_id.
     - Tidak memakai iframe CRUD, fallback transport berantai, atau full reload.
  ============================================================ */
  const SIMPLE_CRUD_KEY='MWG_SIMPLE_CRUD_V1110';
  const SIMPLE_CRUD_MAX_CONCURRENT=1;
  const SIMPLE_CRUD_BATCH_SIZE=8;
  const SIMPLE_CRUD_VERIFY_SIZE=12;
  const SIMPLE_CRUD_DIRECT_PACKED_MAX=4600;
  const SIMPLE_CRUD_MAX_QUEUE=200;
  const SIMPLE_CRUD_ACTIONS=new Set([
    'saveBrief','patchBrief','deleteBrief','setBriefArchive','updateBriefField','markBriefWhatsAppSent','syncBriefRelations',
    'saveTask','deleteTask','setTaskArchive','updateTaskField',
    'saveHotIssue','patchHotIssue','deleteHotIssue','startHotIssueComplaint','finalizeHotIssueComplaint','cancelHotIssueComplaint','updateHotIssueWorkflow','saveHotIssueIntelligenceFeedback','saveMeeting','deleteMeeting',
    'saveAccount','deleteAccount','saveTemplate','deleteTemplate','saveSystemSettings',
    'saveFootage','deleteFootage','saveInsightSnapshot'
  ]);
  const SIMPLE_CRUD_RESULT_REQUIRED=new Set([
    'saveAccount','deleteBrief','syncBriefRelations','saveInsightSnapshot',
    'startHotIssueComplaint','finalizeHotIssueComplaint','cancelHotIssueComplaint',
    'updateHotIssueWorkflow','saveHotIssueIntelligenceFeedback'
  ]);
  const SIMPLE_CRUD_SENSITIVE=new Set(['saveAccount','saveSystemSettings']);
  let simpleCrudInitialized=false,simpleCrudTimer=0,simpleCrudActive=0,simpleCrudMemory=null,simpleCrudPersistTimer=0,crudReconcileTimer=0,simpleCrudBatchBusy=false;
  const simpleCrudActiveIds=new Set();
  function simpleCrudHydrateMemory(){
    if(Array.isArray(simpleCrudMemory))return simpleCrudMemory;
    try{const rows=JSON.parse(localStorage.getItem(SIMPLE_CRUD_KEY)||'[]');simpleCrudMemory=Array.isArray(rows)?rows:[]}catch{simpleCrudMemory=[]}
    return simpleCrudMemory;
  }
  const simpleCrudLoad=()=>simpleCrudHydrateMemory();
  function simpleCrudPersistNow(strict=false){
    clearTimeout(simpleCrudPersistTimer);simpleCrudPersistTimer=0;
    try{localStorage.setItem(SIMPLE_CRUD_KEY,JSON.stringify(simpleCrudMemory||[]));return true}
    catch(e){if(strict)throw new Error('Penyimpanan antrean perangkat penuh atau tidak tersedia. Kosongkan ruang browser dan coba lagi.');return false}
  }
  function simpleCrudSchedulePersist(){
    clearTimeout(simpleCrudPersistTimer);
    const flush=()=>simpleCrudPersistNow();
    simpleCrudPersistTimer=setTimeout(()=>{'requestIdleCallback' in window?requestIdleCallback(flush,{timeout:700}):setTimeout(flush,0)},80);
  }
  const simpleCrudSave=rows=>{simpleCrudMemory=rows||[];simpleCrudSchedulePersist();return simpleCrudMemory};
  const simpleCrudRemove=id=>simpleCrudSave(simpleCrudLoad().filter(x=>x.id!==id));
  window.addEventListener('pagehide',simpleCrudPersistNow);
  const simpleCrudRetryDelay=n=>[2500,6000,15000,30000,60000][Math.min(4,Math.max(0,Number(n||1)-1))];
  const simpleCrudId=(action,payload)=>action==='saveInsightSnapshot'?String(payload?.snapshot_id||payload?._request_id||''):String(payload?.record?.id||payload?.id||payload?.brief_id||'');
  const simpleCrudCollection=action=>({
    saveBrief:'briefs',patchBrief:'briefs',deleteBrief:'briefs',setBriefArchive:'briefs',updateBriefField:'briefs',markBriefWhatsAppSent:'briefs',
    saveTask:'tasks',deleteTask:'tasks',setTaskArchive:'tasks',updateTaskField:'tasks',
    saveHotIssue:'hotIssues',patchHotIssue:'hotIssues',deleteHotIssue:'hotIssues',startHotIssueComplaint:'hotIssues',finalizeHotIssueComplaint:'hotIssues',cancelHotIssueComplaint:'hotIssues',updateHotIssueWorkflow:'hotIssues',saveHotIssueIntelligenceFeedback:'hotIssues',saveMeeting:'meetings',deleteMeeting:'meetings',
    saveAccount:'accounts',deleteAccount:'accounts',saveTemplate:'templates',deleteTemplate:'templates',
    saveFootage:'footages',deleteFootage:'footages'
  })[action]||'';
  function simpleCrudEntityKey(action,payload,meta={}){
    const collection=meta.collection||simpleCrudCollection(action)||action,id=String(meta.id||simpleCrudId(action,payload)||payload?.record?.id||'');
    if(action==='saveSystemSettings')return `${collection}|${String(payload?.key||'')}`;
    if(action==='syncBriefRelations')return `brief-relations|${id}`;
    // Build 2026-08-24.05: aksi arsip tidak boleh menggantikan antrean Simpan/Edit
    // entity yang sama. Arsip harus menjadi langkah terpisah setelah data utama sinkron.
    if(action==='setBriefArchive'||action==='setTaskArchive')return `${collection}|${id}|archive`;
    if(action==='patchHotIssue')return `${collection}|${id}|patch`;
    if(['startHotIssueComplaint','finalizeHotIssueComplaint','cancelHotIssueComplaint'].includes(action))return `${collection}|${id}|complaint`;
    if(action==='updateHotIssueWorkflow')return `${collection}|${id}|workflow`;
    if(action==='saveHotIssueIntelligenceFeedback')return `${collection}|${id}|ai-feedback`;
    if(/Field$/.test(action))return `${collection}|${id}|${String(payload?.field||'')}`;
    if(action==='markBriefWhatsAppSent')return `${collection}|${id}|wa|${String(payload?.person||'')}`;
    return `${collection}|${id}`;
  }
  function simpleCrudUpsert(item){
    const original=simpleCrudLoad(),rows=original.slice();let idx=-1;
    const commit=()=>{
      if(rows.length>SIMPLE_CRUD_MAX_QUEUE)throw new Error('Antrean sinkronisasi penuh (200 perubahan). Sambungkan internet dan tunggu sinkronisasi sebelum menyimpan lagi.');
      simpleCrudSave(rows);
      try{simpleCrudPersistNow(true)}catch(e){simpleCrudMemory=original;simpleCrudPersistNow();throw e}
      scheduleSimpleCrud(0);return item;
    };
    // A dispatched request can still finish after a timeout. Never replace its receipt.
    for(let i=rows.length-1;i>=0;i--){const x=rows[i];if(x.entity_key===item.entity_key&&x.phase==='QUEUED'&&!x.sent_at&&!x.attempts&&!simpleCrudActiveIds.has(x.id)){idx=i;break}}
    if(idx>=0){
      const prior=cloneSafe(rows[idx]);item.created_at=prior.created_at||item.created_at;item.meta.previous=prior.meta?.previous??item.meta.previous;
      if(item.source_action==='patchBrief'&&prior.source_action==='patchBrief'){
        item.payload.changes={...(prior.payload?.changes||{}),...(item.payload?.changes||{})};
        item.payload.expected_updated_at=prior.payload?.expected_updated_at||item.payload?.expected_updated_at||'';
      }
      if(item.source_action==='patchBrief'&&prior.source_action==='saveBrief'){
        prior.payload.record={...(prior.payload?.record||{}),...(item.payload?.changes||{})};
        prior.meta.current={...(prior.meta?.current||prior.payload.record||{}),...(item.payload?.changes||{})};
        prior.next_retry_at=0;prior.last_error='';rows[idx]=prior;commit();return prior;
      }
      if(item.source_action==='patchHotIssue'&&prior.source_action==='patchHotIssue'){
        item.payload.changes={...(prior.payload?.changes||{}),...(item.payload?.changes||{})};
        item.payload.expected_updated_at=prior.payload?.expected_updated_at||item.payload?.expected_updated_at||'';
      }
      if(item.source_action==='patchHotIssue'&&prior.source_action==='saveHotIssue'){
        prior.payload.record={...(prior.payload?.record||{}),...(item.payload?.changes||{})};
        prior.meta.current={...(prior.meta?.current||prior.payload.record||{}),...(item.payload?.changes||{})};
        prior.next_retry_at=0;prior.last_error='';prior.attempts=0;rows[idx]=prior;commit();return prior;
      }
      rows.splice(idx,1)
    }
    rows.push(item);return commit()
  }
  function simpleCrudIdentity(item){
    const action=String(item?.source_action||''),collection=item?.meta?.collection||simpleCrudCollection(action)||(action==='syncBriefRelations'?'briefs':'');
    const id=String(item?.meta?.id||simpleCrudId(action,item?.payload)||item?.payload?.record?.id||'');
    return collection&&id?`${collection}|${id}`:'';
  }
  function simpleCrudHasNewer(item){const key=simpleCrudIdentity(item);return !!key&&simpleCrudLoad().some(x=>x.id!==item.id&&simpleCrudIdentity(x)===key)}
  function scheduleSimpleCrud(delay=30){clearTimeout(simpleCrudTimer);simpleCrudTimer=setTimeout(flushSimpleCrud,delay)}
  function scheduleCrudReconcile(delay=2600){
    clearTimeout(crudReconcileTimer);
    crudReconcileTimer=setTimeout(()=>{
      if(!simpleCrudLoad().length&&navigator.onLine&&Auth.session){
        try{BackgroundSyncManager?.scheduleSync?.(120)}catch(_e){}
      }
    },Math.max(800,Number(delay)||2600));
  }
  function simpleCrudCompactVerify(item){
    return {source_action:item.source_action,request_id:String(item.request_id||item.payload?._request_id||item.payload?.record?._request_id||''),id:String(item.meta?.id||simpleCrudId(item.source_action,item.payload)||''),field:String(item.payload?.field||''),value:item.payload?.value,archived:item.payload?.archived,person:item.payload?.person,changes:item.payload?.changes||null};
  }
  function noCorsPost(action,payload){
    const body=JSON.stringify({action,payload,token:Auth.session?.token||''});
    return fetch(Config.data.apiUrl,{method:'POST',mode:'no-cors',credentials:'omit',redirect:'follow',headers:{'Content-Type':'text/plain;charset=utf-8'},body,keepalive:body.length<60000});
  }
  async function gzipBase64Url(text){
    if(typeof CompressionStream==='undefined')return '';
    const stream=new Blob([String(text||'')],{type:'application/json'}).stream().pipeThrough(new CompressionStream('gzip'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    let binary='',chunk=0x8000;
    for(let i=0;i<bytes.length;i+=chunk)binary+=String.fromCharCode(...bytes.subarray(i,i+chunk));
    return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  async function simpleCrudDirectPayload(item){
    const request={source_action:item.source_action,payload:item.payload};
    const packed=await gzipBase64Url(JSON.stringify(request));
    if(!packed||packed.length>SIMPLE_CRUD_DIRECT_PACKED_MAX)return null;
    return packed;
  }
  function simpleCrudPromoteToBatch(item,reason=''){
    const rows=simpleCrudLoad(),current=rows.find(x=>x.id===item.id);
    if(!current)return;
    current.transport_hint='batch';
    current.phase='QUEUED';
    current.sent_at=0;
    current.verify_at=0;
    current.next_retry_at=Date.now()+450;
    current.last_error=reason||'';
    simpleCrudSave(rows);
  }
  function simpleCrudCommitItems(items){
    return (items||[]).map(item=>({
      client_id:String(item.id||''),
      source_action:String(item.source_action||''),
      request_id:String(item.request_id||item.payload?._request_id||item.payload?.record?._request_id||''),
      payload:cloneSafe(item.payload||{})
    }));
  }
  async function simpleCrudCommitBatch(items){
    const body=JSON.stringify({
      action:'simpleCrudCommitBatch',
      payload:{items:simpleCrudCommitItems(items)},
      token:Auth.session?.token||''
    });
    const started=performance.now();
    const blob=new Blob([body],{type:'text/plain;charset=UTF-8'});

    // Fire-and-verify: browser hanya perlu berhasil MENJADWALKAN request.
    // Konfirmasi data tetap dilakukan oleh verifySimpleCrudBatch.
    try{
      if(typeof navigator.sendBeacon==='function'&&blob.size<=58000){
        const accepted=navigator.sendBeacon(Config.data.apiUrl,blob);
        if(accepted){
          markTransport('simpleCrudCommitBatch','beacon',started,true);
          return {dispatched:true,transport:'beacon'};
        }
      }

      fetch(Config.data.apiUrl,{
        method:'POST',mode:'no-cors',credentials:'omit',redirect:'follow',
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body,keepalive:blob.size<=58000
      }).then(()=>markTransport('simpleCrudCommitBatch','post-bg',started,true))
        .catch(()=>markTransport('simpleCrudCommitBatch','post-bg',started,false));

      return {dispatched:true,transport:'post-bg'};
    }catch(e){
      markTransport('simpleCrudCommitBatch','dispatch',started,false);
      throw new Error('Gagal menjadwalkan sinkronisasi CRUD: '+String(e?.message||e));
    }
  }
  async function simpleCrudVerifyBatch(items){
    const compact=(items||[]).map(item=>({client_id:String(item.id||''),...simpleCrudCompactVerify(item)}));
    try{return await jsonpCall('verifySimpleCrudBatch',{items:compact},5500)}
    catch(err){
      // Large patch payloads do not fit a JSONP URL. POST verification keeps
      // the queue moving instead of retrying the same impossible URL forever.
      if(err?.code==='JSONP_URL_TOO_LONG')return iframeCall('verifySimpleCrudBatch',{items:compact},12000);
      throw err;
    }
  }

  function simpleCrudMergeRecord(collection,record){
    if(!collection||!record?.id)return;const clean=cloneSafe(record);['_request_id','_expected_updated_at','_is_new','_publication_links','_primary_link','_sync_retry_op'].forEach(k=>delete clean[k]);clean._sync_pending=false;clean._sync_error='';Store.mergeRows(collection,[clean]);
    if(collection==='tasks'&&Array.isArray(Store.myTasks)){Store.myTasks=Store.myTasks.filter(x=>String(x.id)!==String(clean.id));if(mutationOwnsTask(clean))Store.myTasks.unshift(clean)}
    if(collection==='briefs'&&Array.isArray(Store.myBriefs)){const i=Store.myBriefs.findIndex(x=>String(x.id)===String(clean.id));if(i>=0)Store.myBriefs[i]={...Store.myBriefs[i],...clean}}
  }
  let crudRenderTimer=0;
  const crudRenderTargets=new Set();
  function simpleCrudRender(meta){
    if(meta?.silent_render===true)return;
    const route=String(meta?.route||'');if(!route||location.hash!==`#${route}`)return;
    crudRenderTargets.add(route);if(crudRenderTimer)return;
    crudRenderTimer=setTimeout(()=>{
      crudRenderTimer=0;const routes=[...crudRenderTargets];crudRenderTargets.clear();
      routes.forEach(route=>{if(location.hash!==`#${route}`)return;if(route==='briefs')BriefModule.refreshImmediate();else if(route==='tasks')TaskModule.reloadPage();else if(route==='footages')FootageModule.refreshLocal();else if(['accounts','templates','meetings'].includes(route)&&!Utils.q('#accountForm,#templateForm,#meetingForm'))App.navigate(route,false)});
    },16);
  }
  function briefRelationsPayload(record,previous){
    const same=(a,b)=>JSON.stringify(a??null)===JSON.stringify(b??null);
    const normalizeLinks=links=>(Array.isArray(links)?links:[]).filter(x=>String(x?.url||'').trim()).map(x=>({id:String(x.id||''),url:String(x.url||'').trim(),platform:String(x.platform||InsightTracker.detectPlatform(x.url||'')),account_label:String(x.account_label||''),content_type:String(x.content_type||''),_initial_metrics:x._initial_metrics&&typeof x._initial_metrics==='object'?x._initial_metrics:null,_scan_meta:x._scan_meta&&typeof x._scan_meta==='object'?x._scan_meta:null})).sort((a,b)=>a.url.localeCompare(b.url));
    const syncTasks=!previous||['judul','deadline','status','jobdesk','archived'].some(k=>!same(previous?.[k],record?.[k]));
    const submittedLinks=Array.isArray(record?._publication_links)?cloneSafe(record._publication_links):null;
    const previousLinks=Array.isArray(previous?.publication_links)?previous.publication_links:(previous?.id?InsightTracker.peekBriefLinks(previous.id):[]);
    const publicationLinks=submittedLinks!==null&&!same(normalizeLinks(submittedLinks),normalizeLinks(previousLinks))?submittedLinks:null;
    const submittedPrimary=record?._primary_link!==undefined?cloneSafe(record._primary_link):null;
    const primaryLink=submittedPrimary&&!same(submittedPrimary,previous?._primary_link||null)?submittedPrimary:null;
    const completeTasks=String(record?.status||'')==='Insight'&&String(previous?.status||'')!=='Insight';
    if(!syncTasks&&publicationLinks===null&&primaryLink===null&&!completeTasks)return null;
    return {record:{id:record.id,judul:record.judul,deadline:record.deadline,status:record.status,archived:!!record.archived,jobdesk:cloneSafe(record.jobdesk||[]),petugas:cloneSafe(record.petugas||[]),petugas_ids:cloneSafe(record.petugas_ids||[])},sync_tasks:syncTasks,publication_links:publicationLinks,primary_link:primaryLink,complete_tasks:completeTasks,_request_id:Utils.id('REQREL')}
  }
  function enqueueBriefRelations(record,previous){
    const payload=briefRelationsPayload(record,previous);if(!payload)return;
    simpleCrudWrite('syncBriefRelations',payload,{route:'tasks',id:String(record.id),label:'Sinkronisasi tugas Brief'})
  }
  function simpleCrudApply(item,result){
    const meta=item.meta||{},collection=meta.collection||simpleCrudCollection(item.source_action),record=result?.record||((result&&result.id)?result:null);
    const newerPending=simpleCrudHasNewer(item);
    if(item.source_action==='saveInsightSnapshot'){
      if(result?.link&&typeof InsightTracker!=='undefined')InsightTracker.applyServerSnapshotResult?.(result,item.payload);
      Store.persistCache?.().catch(()=>{});
      return;
    }
    if(record&&collection&&!newerPending)simpleCrudMergeRecord(collection,record);
    if(item.source_action==='deleteBrief'){const briefId=String(meta.id||item.payload?.id||result?.brief_id||'');const deletedIds=new Set((result?.deleted_task_ids||[]).map(String));Store.tasks=(Store.tasks||[]).filter(t=>String(t.brief_id)!==briefId&&!deletedIds.has(String(t.id)));if(Array.isArray(Store.myTasks))Store.myTasks=Store.myTasks.filter(t=>String(t.brief_id)!==briefId&&!deletedIds.has(String(t.id)));Store.rebuildIndexes?.()}
    if(Array.isArray(result?.related_records)&&!newerPending){const briefId=String(meta.id||result?.record?.id||'');Store.tasks=(Store.tasks||[]).filter(t=>String(t.brief_id)!==briefId);Store.tasks.unshift(...result.related_records.map(x=>({...x,_sync_pending:false,_sync_error:''})));if(Array.isArray(Store.myTasks))Store.myTasks=Store.tasks.filter(mutationOwnsTask);Store.rebuildIndexes?.()}
    if((item.source_action==='saveBrief'||item.source_action==='patchBrief')&&!result?.relations_applied&&!item.payload?.relations)enqueueBriefRelations(meta.current||item.payload?.record||Store.briefById?.(meta.id)||{},meta.previous||null);
    if(item.source_action==='saveHotIssue'&&meta.listening_cluster_id){SocialListening?.markConverted?.(meta.listening_cluster_id,String(record?.id||meta.id||'')).catch(()=>{})}
    if(['startHotIssueComplaint','finalizeHotIssueComplaint','cancelHotIssueComplaint'].includes(item.source_action)&&record){try{HotIssue?.onComplaintSynced?.(item.source_action,record)}catch(_e){}}
    if(collection)Store.markDirty?.(collection);Store.persistCache?.(collection).catch(()=>{});simpleCrudRender(meta?.silent_render?{...meta,silent_render:false}:meta);
    window.dispatchEvent(new CustomEvent('mwg:crud-result',{detail:{id:String(meta.id||record?.id||''),action:item.source_action,ok:true}}));
  }
  function simpleCrudMarkPending(item,pending,error=''){
    const meta=item.meta||{},collection=meta.collection||simpleCrudCollection(item.source_action),id=String(meta.id||simpleCrudId(item.source_action,item.payload)||'');if(!collection||!id)return;
    const row=(Store[collection]||[]).find(x=>String(x.id)===id);if(row){row._sync_pending=!!pending;row._sync_error=String(error||'');if(meta.route!=='calendar')Store.persistCache?.().catch(()=>{});if(error)simpleCrudRender(meta?.silent_render?{...meta,silent_render:false}:meta)}
  }
  function simpleCrudRollback(item,message,force=false){
    const meta=item.meta||{},collection=meta.collection||simpleCrudCollection(item.source_action),id=String(meta.id||simpleCrudId(item.source_action,item.payload)||'');
    if(item.source_action==='saveInsightSnapshot'){
      try{InsightTracker?.markSnapshotSyncError?.(item.payload?.link_id,message)}catch(_e){}
      if(!meta.silent_error)Utils.toast(`Snapshot Insight belum dapat disimpan: ${message}`,'warning');
      return;
    }
    if(!force&&simpleCrudHasNewer(item)){simpleCrudMarkPending(item,true,'');if(!meta.silent_error)Utils.toast(`${meta.label||'Data'} belum tersimpan: ${message}. Perubahan berikutnya masih menunggu sinkronisasi.`,'warning');return}
    if(meta.operation==='delete'){if(meta.previous)simpleCrudMergeRecord(collection,meta.previous)}else if(meta.previous)simpleCrudMergeRecord(collection,meta.previous);else if(collection)mutationRemove(collection,id);
    if(Array.isArray(meta.related_previous)&&meta.related_collection){Store.mergeRows(meta.related_collection,meta.related_previous);if(meta.related_collection==='tasks'&&Array.isArray(Store.myTasks))Store.myTasks=Store.tasks.filter(mutationOwnsTask);Store.rebuildIndexes?.()}
    Store.persistCache?.().catch(()=>{});simpleCrudRender(meta?.silent_render?{...meta,silent_render:false}:meta);if(!meta.silent_error)Utils.toast(`${meta.label||'Data'} belum dapat disimpan: ${message}`,'warning')
  }
  function simpleCrudSessionError(err){return /sesi berakhir|sesi tidak ditemukan|session|login kembali|token/i.test(String(err?.message||err||''))}
  function simpleCrudTransient(err){return !navigator.onLine||/timeout|koneksi|network|failed to fetch|load failed|belum terkonfirmasi|sedang sibuk|dicoba ulang|service invoked too many times|internal error|server error|temporarily/i.test(String(err?.message||err||''))}
  function simpleCrudHandleFailure(item,err){
    const rows=simpleCrudLoad(),idx=rows.findIndex(x=>x.id===item.id),msg=String(err?.message||err||'Sinkronisasi gagal');
    if(idx<0)return;
    const current=rows[idx];

    if(simpleCrudSessionError(err)){
      current.phase='QUEUED';current.last_error='Menunggu login ulang';current.next_retry_at=Date.now()+60000;current.verify_at=0;current.sent_at=0;
      simpleCrudSave(rows);simpleCrudMarkPending(current,true,'');
      setTimeout(()=>{try{Auth.expire('Sesi berakhir. Data lokal tetap aman; login ulang untuk melanjutkan sinkronisasi.')}catch(_e){}},0);
      return;
    }

    const archiveMissing=current.source_action==='setBriefArchive'&&/Brief tidak ditemukan/i.test(msg)&&!current.recovery_attempted;
    if(archiveMissing){
      const briefId=String(current.meta?.id||current.payload?.id||''),local=cloneSafe(Store?.briefById?.(briefId)||current.meta?.previous||current.meta?.current||null);
      if(local?.id&&local?.judul&&local?.tanggal&&local?.deadline){
        current.recovery_attempted=true;current.phase='QUEUED';current.attempts=Number(current.attempts||0)+1;current.last_error='Menunggu Brief tersinkron ke server';current.next_retry_at=Date.now()+3000;current.verify_at=0;current.sent_at=0;
        simpleCrudSave(rows);
        ['_sync_pending','_sync_error','_lite','archived','archived_at','archived_by'].forEach(k=>delete local[k]);
        const relations=briefRelationsPayload(local,null);
        simpleCrudWrite('saveBrief',{record:local,relations},{collection:'briefs',operation:'save',route:'briefs',id:briefId,previous:null,current:local,silent_render:true,label:'Pulihkan Sinkronisasi Brief'});
        simpleCrudMarkPending(current,true,'');
        return;
      }
    }

    if(!simpleCrudTransient(err)){
      simpleCrudRemove(item.id);simpleCrudRollback(current,msg);
      window.dispatchEvent(new CustomEvent('mwg:crud-result',{detail:{id:String(current.meta?.id||current.payload?.record?.id||''),action:current.source_action,error:msg,ok:false}}));return;
    }

    current.phase='QUEUED';current.attempts=Number(current.attempts||0)+1;current.last_error=msg;current.verify_at=0;current.sent_at=0;
    current.next_retry_at=Date.now()+simpleCrudRetryDelay(current.attempts);
    simpleCrudSave(rows);simpleCrudMarkPending(current,true,current.attempts>=3?'Belum tersimpan':'');
    if(current.attempts===3&&!current.meta?.silent_error)Utils.toast(`${current.meta?.label||'Data'} masih aman di perangkat dan akan dicoba lagi.`,'warning');
  }

  function simpleCrudBlockedByPrerequisite(item,rows){
    const key=simpleCrudIdentity(item),index=(rows||[]).findIndex(x=>x.id===item?.id);
    if(!key||index<0)return false;
    // Keep all writes to one record in enqueue order, including SENT receipts.
    return rows.slice(0,index).some(other=>simpleCrudIdentity(other)===key);
  }

  async function processSimpleCrudDirect(item){
    if(!item||simpleCrudBatchBusy)return;
    simpleCrudBatchBusy=true;simpleCrudActive=1;simpleCrudActiveIds.add(item.id);
    try{
      let packed='';try{packed=await simpleCrudDirectPayload(item)}catch(_e){packed=''}
      if(!packed){simpleCrudPromoteToBatch(item);return}
      const result=await jsonpCall('simpleCrudPacked',{packed},5200);
      simpleCrudRemove(item.id);
      simpleCrudApply(item,result||{});
    }catch(err){
      if(simpleCrudSessionError(err)){
        simpleCrudHandleFailure(item,err);
      }else if(simpleCrudTransient(err)){
        // Satu kali direct gagal -> retry berikutnya masuk batch.
        // request_id tetap sama sehingga aman terhadap late callback.
        const rows=simpleCrudLoad(),current=rows.find(x=>x.id===item.id);
        if(current){
          current.transport_hint='batch';
          current.phase='QUEUED';
          current.sent_at=0;current.verify_at=0;
          current.attempts=Number(current.attempts||0)+1;
          current.next_retry_at=Date.now()+650;
          current.last_error=String(err?.message||err||'Direct write timeout');
          simpleCrudSave(rows);
          simpleCrudMarkPending(current,true,'');
        }
      }else{
        simpleCrudHandleFailure(item,err);
      }
    }finally{
      simpleCrudActiveIds.delete(item.id);simpleCrudActive=0;simpleCrudBatchBusy=false;
      try{BackgroundSyncManager?.renderIndicator?.()}catch(_e){}
      if(simpleCrudLoad().length)scheduleSimpleCrud(80);else scheduleCrudReconcile(1200);
    }
  }

  async function processSimpleCrudCommitBatch(items){
    if(!items?.length||simpleCrudBatchBusy)return;
    simpleCrudBatchBusy=true;simpleCrudActive=1;items.forEach(x=>simpleCrudActiveIds.add(x.id));
    try{
      await simpleCrudCommitBatch(items);
      const now=Date.now(),rows=simpleCrudLoad();
      items.forEach(item=>{
        const idx=rows.findIndex(x=>x.id===item.id);if(idx<0)return;
        rows[idx].phase='SENT';rows[idx].sent_at=now;rows[idx].verify_at=now+900;rows[idx].last_error='';
      });
      simpleCrudSave(rows);
    }catch(err){items.forEach(item=>simpleCrudHandleFailure(item,err))}
    finally{
      items.forEach(x=>simpleCrudActiveIds.delete(x.id));simpleCrudActive=0;simpleCrudBatchBusy=false;
      try{BackgroundSyncManager?.renderIndicator?.()}catch(_e){}
      scheduleSimpleCrud(180);
    }
  }

  async function processSimpleCrudVerifyBatch(items){
    if(!items?.length||simpleCrudBatchBusy)return;
    simpleCrudBatchBusy=true;simpleCrudActive=1;items.forEach(x=>simpleCrudActiveIds.add(x.id));
    try{
      const out=await simpleCrudVerifyBatch(items),serverRows=Array.isArray(out?.rows)?out.rows:[],byReq=new Map(serverRows.map(x=>[String(x.request_id||''),x]));
      let queue=simpleCrudLoad(),now=Date.now(),success=[];
      for(const item of items){
        const row=byReq.get(String(item.request_id||'')),idx=queue.findIndex(x=>x.id===item.id);
        if(idx<0)continue;
        if(row?.status==='SUCCESS'){
          success.push({item,result:row.result||{}});
          queue.splice(idx,1);
          continue;
        }
        if(row?.status==='ERROR'){
          simpleCrudSave(queue);
          simpleCrudHandleFailure(item,new Error(row.error||'Server menolak perubahan.'));
          queue=simpleCrudLoad();
          continue;
        }
        const current=queue.find(x=>x.id===item.id);if(!current)continue;
        const age=now-Number(current.sent_at||now);
        if(age>=12000){
          current.phase='QUEUED';current.attempts=Number(current.attempts||0)+1;current.next_retry_at=now+simpleCrudRetryDelay(current.attempts);current.verify_at=0;current.sent_at=0;current.last_error='Belum ada konfirmasi server';
        }else{
          current.phase='SENT';current.verify_at=now+1600;
        }
      }
      simpleCrudSave(queue);
      success.forEach(x=>simpleCrudApply(x.item,x.result));
    }catch(err){
      if(simpleCrudSessionError(err)){items.forEach(item=>simpleCrudHandleFailure(item,err))}
      else{
        const rows=simpleCrudLoad(),now=Date.now();
        items.forEach(item=>{const current=rows.find(x=>x.id===item.id);if(current){current.phase='SENT';current.verify_at=now+1800;current.last_error=String(err?.message||err||'Verifikasi tertunda')}});
        simpleCrudSave(rows);
      }
    }finally{
      items.forEach(x=>simpleCrudActiveIds.delete(x.id));simpleCrudActive=0;simpleCrudBatchBusy=false;
      try{BackgroundSyncManager?.renderIndicator?.()}catch(_e){}
      if(simpleCrudLoad().length)scheduleSimpleCrud(350);else scheduleCrudReconcile(1800);
    }
  }

  function flushSimpleCrud(){
    if(!navigator.onLine||!Auth.session?.token||simpleCrudBatchBusy)return;
    const now=Date.now(),uid=String(Auth.session?.user?.id||Auth.session?.user?.username||'');
    let rows=simpleCrudLoad().filter(x=>now-Number(x.created_at||0)<1209600000);
    rows.forEach(x=>{if(!x.phase)x.phase='QUEUED'});
    simpleCrudSave(rows);

    const dueVerify=rows.filter(x=>(!x.user_id||String(x.user_id)===uid)&&x.phase==='SENT'&&Number(x.verify_at||0)<=now&&!simpleCrudActiveIds.has(x.id)).slice(0,SIMPLE_CRUD_VERIFY_SIZE);
    if(dueVerify.length){processSimpleCrudVerifyBatch(dueVerify);return}

    const ready=rows.filter(x=>(!x.user_id||String(x.user_id)===uid)&&x.phase!=='SENT'&&Number(x.next_retry_at||0)<=now&&!simpleCrudActiveIds.has(x.id)&&!simpleCrudBlockedByPrerequisite(x,rows));

    if(ready.length===1&&!SIMPLE_CRUD_SENSITIVE.has(ready[0].source_action)&&String(ready[0].transport_hint||'')!=='batch'&&Number(ready[0].attempts||0)===0){
      processSimpleCrudDirect(ready[0]);return
    }

    const picked=ready.slice(0,SIMPLE_CRUD_BATCH_SIZE);
    if(picked.length)processSimpleCrudCommitBatch(picked);
  }

  function simpleCrudWrite(action,payload={},meta={}){
    if(!SIMPLE_CRUD_ACTIONS.has(action))return backgroundWrite(action,payload,meta);
    payload=prepareWritePayload(action,payload);const collection=meta.collection||simpleCrudCollection(action),id=String(meta.id||simpleCrudId(action,payload)||''),now=Date.now(),fullMeta={collection,operation:meta.operation||(/delete/i.test(action)?'delete':/Archive|Field|WhatsApp/.test(action)?'field':'save'),route:meta.route||'',id,previous:cloneSafe(meta.previous||null),current:cloneSafe(meta.current||null),silent_render:meta.silent_render===true,silent_error:meta.silent_error===true,label:meta.label||'Data'};
    const requestId=String(payload._request_id||payload.record?._request_id||Utils.id('REQ'));payload._request_id=requestId;if(payload.record)payload.record._request_id=requestId;
    fullMeta.related_previous=cloneSafe(meta.related_previous||null);fullMeta.related_collection=meta.related_collection||'';fullMeta.listening_cluster_id=String(meta.listening_cluster_id||'');
    const item={id:Utils.id('SC'),entity_key:simpleCrudEntityKey(action,payload,fullMeta),user_id:String(Auth.session?.user?.id||Auth.session?.user?.username||''),source_action:action,payload:cloneSafe(payload),request_id:requestId,meta:fullMeta,created_at:now,attempts:0,next_retry_at:now,phase:'QUEUED',sent_at:0,verify_at:0};
    if(isDemo()){Promise.resolve(localCall(action,payload)).then(result=>simpleCrudApply(item,result)).catch(err=>simpleCrudRollback(item,String(err?.message||err)));return Promise.resolve({queued:true,local:true,id})}
    try{simpleCrudUpsert(item)}catch(err){simpleCrudRollback(item,String(err?.message||err),true);return Promise.resolve({queued:false,error:String(err?.message||err),id})}
    simpleCrudMarkPending(item,true,'');try{BackgroundSyncManager?.renderIndicator?.()}catch(_e){}if(navigator.onLine)scheduleSimpleCrud(0);return Promise.resolve({queued:true,pending:!navigator.onLine,id,updated_at:Utils.isoNow()})
  }
  function retrySimpleCrud(id){const rows=simpleCrudLoad();rows.forEach(x=>{if(!id||String(x.meta?.id)===String(id)){x.phase='QUEUED';x.sent_at=0;x.verify_at=0;x.next_retry_at=0;x.last_error='';x.attempts=0;x.transport_hint=''}});simpleCrudSave(rows);scheduleSimpleCrud(10)}
  function reconcileSimpleCrudRows(collection,serverRows){
    const map=new Map((Array.isArray(serverRows)?serverRows:[]).filter(x=>x?.id).map(x=>[String(x.id),cloneSafe(x)])),uid=String(Auth.session?.user?.id||Auth.session?.user?.username||'');
    simpleCrudLoad().filter(x=>(!x.user_id||String(x.user_id)===uid)&&x.meta?.collection===collection).forEach(item=>{const id=String(item.meta?.id||simpleCrudId(item.source_action,item.payload)||'');if(!id)return;if(item.meta?.operation==='delete'){map.delete(id);return}const local=(Store?.[collection]||[]).find(x=>String(x.id)===id),submitted=item.payload?.record,rec=cloneSafe(local||submitted||map.get(id)||{});if(rec?.id)map.set(id,{...(map.get(id)||{}),...rec,_sync_pending:true,_sync_error:item.attempts>=3?'Belum tersimpan':''})});
    return [...map.values()]
  }
  function migrateLegacyCrudQueues(){
    const migrated=[];
    briefQueueLoad().forEach(x=>migrated.push({action:'saveBrief',payload:{record:x.record,_request_id:x.request_id},meta:{collection:'briefs',operation:'save',route:'briefs',id:x.record?.id,previous:x.previous,label:'Simpan Brief'}}));briefQueueSave([]);
    mutationQueueLoad().forEach(x=>{if(SIMPLE_CRUD_ACTIONS.has(x.action))migrated.push({action:x.action,payload:x.payload,meta:x.meta})});mutationQueueSave(mutationQueueLoad().filter(x=>!SIMPLE_CRUD_ACTIONS.has(x.action)));
    footageSimpleLoad().forEach(x=>migrated.push({action:x.operation==='delete'?'deleteFootage':'saveFootage',payload:x.payload,meta:{collection:'footages',operation:x.operation,route:'footages',id:x.entity_id,previous:x.previous,label:x.operation==='delete'?'Hapus Footage':'Simpan Footage'}}));footageSimpleSave([]);
    fastQueueLoad().forEach(x=>{if(x.action==='quickUpdateBriefField')migrated.push({action:'updateBriefField',payload:x.payload,meta:{collection:'briefs',operation:'field',route:'calendar',id:x.payload?.id,label:'Update Kalender'}});if(x.action==='quickUpdateTaskField')migrated.push({action:'updateTaskField',payload:x.payload,meta:{collection:'tasks',operation:'field',route:'calendar',id:x.payload?.id,label:'Update Kalender'}})});fastQueueSave([]);
    migrated.forEach(x=>simpleCrudWrite(x.action,x.payload,x.meta||{}))
  }
  function initSimpleCrudSync(){
    if(simpleCrudInitialized)return;simpleCrudInitialized=true;migrateLegacyCrudQueues();window.addEventListener('online',()=>scheduleSimpleCrud(10));document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleSimpleCrud(20)});setInterval(()=>{if(simpleCrudLoad().length)scheduleSimpleCrud(20)},30000);scheduleSimpleCrud(80)
  }
  async function localCall(action,{...payload}){
    await new Promise(r=>setTimeout(r,120));const user=Auth.session?.user;
    switch(action){
      case 'health': return {mode:'demo',message:'Local demo ready'};
      case 'login': return LocalDB.auth(payload.username,payload.password);
      case 'loginFast': {const session=LocalDB.auth(payload.username,payload.password);return {session,data:LocalDB.bootstrap(session.user)}}
      case 'loginTurbo': {const session=LocalDB.auth(payload.username,payload.password);return {session,data:LocalDB.bootstrap(session.user),revision:'demo',cache_reused:false}}
      case 'loginLite': {const session=LocalDB.auth(payload.username,payload.password),db=LocalDB.load();return {session,data:{partial:true,core_loaded:false,accounts:session.user.role==='SUPERADMIN'?db.accounts:[],templates:db.templates||[],notifications:(db.notifications||[]).slice(0,20),systemSettings:{},revision:'demo',apiInfo:{version:'demo'},performance:{server_ms:5,login_lite:true}},revision:'demo',cache_reused:false}}
      case 'loginSimple': {const session=LocalDB.auth(payload.username,payload.password),db=LocalDB.load(),accounts=(db.accounts||[]).map(a=>({id:a.id,username:a.username||'',password:a.password||'',nama:a.nama,role:a.role,whatsapp:a.whatsapp||''})),templates=db.templates||[];return {session,apiInfo:{version:'demo',capabilities:['simple_core_sync_v1180','simple_sync_v1221']},reference_pack:{accounts,templates,revisions:{accounts:'demo',templates:'demo'},generated_at:Utils.isoNow(),complete:true},performance:{server_ms:2,simple_login:true,reference_pack:true}}}
      case 'bootstrapFast': return LocalDB.bootstrap(user);
      case 'bootstrap': return LocalDB.bootstrap(user);
      case 'getBriefPage': {
        const db=LocalDB.load(),search=String(payload.search||'').toLowerCase(),archive=String(payload.archive||'active'),limit=Math.max(1,Math.min(Number(payload.limit)||10,50)),page=Math.max(1,Number(payload.page)||1);
        let rows=[...(db.briefs||[])].filter(b=>(archive==='all'||(archive==='archived')===!!b.archived)&&(!search||[b.judul,b.detail_brief,b.tujuan_konten].join(' ').toLowerCase().includes(search))&&(!payload.status||b.status===payload.status)&&(!payload.category||b.kategori_konten===payload.category)&&(!payload.date||Utils.sameDate(b.tanggal,payload.date)));
        rows.sort((a,b)=>String(b[payload.sort_key||'tanggal']||'').localeCompare(String(a[payload.sort_key||'tanggal']||'')));
        const total=rows.length,start=(page-1)*limit;return {rows:rows.slice(start,start+limit),total,page,limit,total_pages:Math.max(1,Math.ceil(total/limit)),summary:{total,active:rows.filter(b=>['Planning','Produksi','Review'].includes(b.status)).length,published:rows.filter(b=>['Publish','Insight'].includes(b.status)).length,draft:rows.filter(b=>(b.status||'Draft')==='Draft').length,overdue:0}};
      }
      case 'getTaskPage': {
        const db=LocalDB.load(),search=String(payload.search||'').toLowerCase(),archive=String(payload.archive||'active'),limit=Math.max(1,Math.min(Number(payload.limit)||10,50)),page=Math.max(1,Number(payload.page)||1),same=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase();
        let rows=[...(db.tasks||[])].filter(t=>(user.role==='SUPERADMIN'||same(t.petugas,user.nama))&&(archive==='all'||(archive==='archived')===!!t.archived)&&(!search||[t.judul_tugas,t.petugas,t.jobdesk,t.catatan].join(' ').toLowerCase().includes(search))&&(!payload.status||t.status===payload.status)&&(!payload.priority||t.prioritas===payload.priority));
        const briefMap=Object.fromEntries((db.briefs||[]).map(b=>[b.id,b.judul]));rows=rows.map(t=>({...t,brief_title:briefMap[t.brief_id]||''}));
        rows.sort((a,b)=>String(b[payload.sort_key||'created_at']||'').localeCompare(String(a[payload.sort_key||'created_at']||'')));
        const total=rows.length,start=(page-1)*limit,today=Utils.today();return {rows:rows.slice(start,start+limit),total,page,limit,total_pages:Math.max(1,Math.ceil(total/limit)),summary:{total,active:rows.filter(t=>t.status!=='Selesai').length,done:rows.filter(t=>t.status==='Selesai').length,today:rows.filter(t=>Utils.sameDate(t.deadline,today)&&t.status!=='Selesai').length,overdue:rows.filter(t=>Utils.toDateKey(t.deadline)<today&&t.status!=='Selesai').length}};
      }
      case 'getChangesSince': return {not_modified:true,revision:'demo',generated_at:Utils.isoNow()};
      case 'getWorkspaceLite': {
        const db=LocalDB.bootstrap(user),raw=LocalDB.load(),now=Utils.isoNow();
        return {briefs:(db.briefs||[]).filter(x=>!x.archived).slice(0,200).map(x=>({...x,_lite:true})),tasks:(db.tasks||[]).filter(x=>!x.archived).slice(0,400).map(x=>({...x,_lite:true})),account_options:user?.role==='SUPERADMIN'?[...(raw.accounts||[])]:[],generated_at:now,workspace_counts:{briefs:Math.min((db.briefs||[]).length,200),tasks:Math.min((db.tasks||[]).length,400)},total_counts:{briefs:(db.briefs||[]).length,tasks:(db.tasks||[]).length},apiInfo:{version:'demo',capabilities:['workspace_lite_v1190']}};
      }
      case 'getBriefDetail': {const db=LocalDB.bootstrap(user),record=(db.briefs||[]).find(x=>String(x.id)===String(payload.id));return {record:record?{...record,_lite:false}:null}}
      case 'getTaskDetail': {const db=LocalDB.bootstrap(user),record=(db.tasks||[]).find(x=>String(x.id)===String(payload.id));return {record:record?{...record,_lite:false}:null}}
      case 'getHotIssueDetail': {const db=LocalDB.bootstrap(user),record=(db.hotIssues||[]).find(x=>String(x.id)===String(payload.id));return {record:record?{...record,_lite:false}:null}}
      case 'getMeetingIndexV1306': {const db=LocalDB.bootstrap(user),rows=(db.meetings||[]).map(x=>({...x,notulen_preview:String(x.notulen||'').slice(0,500),keputusan_preview:String(x.keputusan||'').slice(0,300),notulen:'',keputusan:'',_lite:true}));return {kind:'meetings',rows,full:true,generated_at:Utils.isoNow(),performance:{mode:'demo_meeting_index_v1306'}}}
      case 'getMeetingDetail': {const db=LocalDB.bootstrap(user),record=(db.meetings||[]).find(x=>String(x.id)===String(payload.id));return {record:record?{...record,_lite:false}:null}}
      case 'bulkImportHotIssues': {
        const db=LocalDB.load(),records=Array.isArray(payload.records)?payload.records:[],existing=db.hotIssues||[],seen=new Set(),insertedIds=[],queuedIds=[],skippedRows=[],failedRows=[],now=Utils.isoNow(),today=Utils.today();
        const norm=s=>String(s||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
        const urlKey=u=>{let s=String(u||'').trim().toLowerCase();if(!s)return'';try{const x=new URL(s);['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','gclid'].forEach(k=>x.searchParams.delete(k));x.hash='';s=x.toString().replace(/\/$/,'')}catch{}return s};
        const keys=r=>{const out=[];const u=urlKey(r.link);if(u)out.push('L|'+u);const t=norm(r.judul);if(t&&r.tanggal)out.push('T|'+String(r.tanggal)+'|'+t);if(r.id)out.push('I|'+String(r.id));return out};
        existing.forEach(r=>keys(r).forEach(k=>seen.add(k)));
        records.slice(0,500).forEach((input,i)=>{const row=Number(input._import_row)||i+2;try{const r={id:String(input.id||Utils.id('HOT')),tanggal:today,judul:String(input.judul||'').trim(),deskripsi:String(input.deskripsi||'').trim(),sumber:String(input.sumber||'').trim(),link:String(input.link||'').trim(),status:'Baru',sentimen:'',kategori:'',urgensi:'',ringkasan:'',rekomendasi_ai:'',ai_detail:'',ai_status:'Antre'};if(!r.judul||!r.deskripsi)throw new Error('Judul dan deskripsi wajib diisi.');const kk=keys(r);if(kk.some(k=>seen.has(k))){skippedRows.push({row,reason:'Duplikat'});return}kk.forEach(k=>seen.add(k));r.created_by=user?.nama||'Demo';r.created_at=now;r.updated_at=now;existing.unshift(r);insertedIds.push(r.id);queuedIds.push(r.id)}catch(e){failedRows.push({row,error:String(e.message||e)})}});db.hotIssues=existing;LocalDB.save(db);return {imported:insertedIds.length,skipped:skippedRows.length,failed:failedRows.length,inserted_ids:insertedIds,ai_queued:queuedIds.length,ai_queued_ids:queuedIds,ai_available:true,skipped_rows:skippedRows,failed_rows:failedRows,generated_at:Utils.isoNow()};
      }
      case 'getHotIssueAiStatuses': {
        const db=LocalDB.load(),wanted=new Set((Array.isArray(payload.ids)?payload.ids:[]).map(String)),rows=[];(db.hotIssues||[]).forEach(h=>{if(!wanted.has(String(h.id)))return;if(['Antre','Proses'].includes(String(h.ai_status||''))){const text=[h.judul,h.deskripsi].join(' ').toLowerCase(),negative=/rusak|keluhan|aduan|gagal|bahaya|korban|lambat/.test(text);h.ai_status='Selesai';h.sentimen=negative?'Negatif':'Netral';h.kategori='Pelayanan Publik';h.urgensi=negative?'Tinggi':'Sedang';h.ringkasan=String(h.deskripsi||h.judul||'').slice(0,220);h.rekomendasi_ai='Verifikasi fakta dan siapkan tindak lanjut.';h.ai_detail=JSON.stringify({model:'demo-gemini',analyzed_at:Utils.isoNow(),skor_prioritas:negative?78:55,konten_pilar:"Kabar Gus'e"});h.updated_at=Utils.isoNow()}rows.push({id:h.id,ai_status:h.ai_status,sentimen:h.sentimen,kategori:h.kategori,urgensi:h.urgensi,ringkasan:h.ringkasan,rekomendasi_ai:h.rekomendasi_ai,ai_detail:h.ai_detail,updated_at:h.updated_at})});LocalDB.save(db);return {rows,generated_at:Utils.isoNow()};
      }
      case 'refreshHotIssueDaily': {
        const db=LocalDB.load(),date=String(payload.date||Utils.today()),today=(db.hotIssues||[]).filter(x=>Utils.toDateKey(x.tanggal)===date),pending=today.filter(x=>String(x.ai_status||'')!=='Selesai').length;return {coverage:{total:(db.hotIssues||[]).length,analyzed:(db.hotIssues||[]).length-pending,pending,today_total:today.length,today_analyzed:today.length-pending,today_pending:pending,date},daily:null,queued:pending>0,generated_at:Utils.isoNow()};
      }
      case 'getHotIssueTrend7Days': {
        const db=LocalDB.load(),end=String(payload.end_date||Utils.today()),ed=new Date(end+'T12:00:00'),dates=[];for(let i=6;i>=0;i--){const d=new Date(ed);d.setDate(d.getDate()-i);dates.push(Utils.dateKey(d))}const rows=(db.hotIssues||[]).filter(x=>{const d=Utils.toDateKey(x.tanggal);return d>=dates[0]&&d<=end}),cats={};rows.forEach(r=>{const k=String(r.kategori||'Isu Umum');if(!cats[k])cats[k]={title:k,lead_id:r.id,category:k,total:0,daily:Object.fromEntries(dates.map(d=>[d,0])),sources:new Set()};cats[k].total++;cats[k].daily[Utils.toDateKey(r.tanggal)]++;cats[k].sources.add(r.sumber||'Manual')});const topics=Object.values(cats).sort((a,b)=>b.total-a.total).slice(0,5).map(t=>{const series=dates.map(d=>({date:d,count:t.daily[d]})),peak=series.slice().sort((a,b)=>b.count-a.count)[0]||{date:dates[0],count:0};return {title:t.title,lead_id:t.lead_id,category:t.category,total:t.total,source_count:t.sources.size,series,direction:'Stabil',change_pct:0,peak_date:peak.date,peak_count:peak.count}}),done=rows.filter(r=>r.ai_status==='Selesai').length;return {start_date:dates[0],end_date:end,dates,daily_totals:dates.map(d=>({date:d,total:rows.filter(r=>Utils.toDateKey(r.tanggal)===d).length})),topics,insights:topics[0]?[`Topik dominan: ${topics[0].title}.`]:[],coverage:{total:rows.length,analyzed:done,pending:rows.length-done,percent:rows.length?Math.round(done/rows.length*100):100},generated_at:Utils.isoNow()};
      }
      case 'getHotIssueDailyHistory': return {rows:[],total:0,page:1,limit:15,total_pages:1,generated_at:Utils.isoNow()};
      case 'globalSearchLite': {
        const db=LocalDB.bootstrap(user),q=String(payload.q||'').toLowerCase(),rows=[];(db.briefs||[]).forEach(x=>{if(rows.length<12&&[x.id,x.judul].join(' ').toLowerCase().includes(q))rows.push({type:'brief',id:x.id,title:x.judul,meta:x.status||''})});(db.tasks||[]).forEach(x=>{if(rows.length<12&&[x.id,x.judul_tugas,x.petugas].join(' ').toLowerCase().includes(q))rows.push({type:'task',id:x.id,title:x.judul_tugas,meta:x.petugas||''})});return {rows};
      }
      case 'getCoreDataSimple': {
        const db=LocalDB.bootstrap(user), raw=LocalDB.load(), now=Utils.isoNow();
        return {briefs:[...(db.briefs||[])],tasks:[...(db.tasks||[])],accounts:user?.role==='SUPERADMIN'?[...(raw.accounts||[])]:[],generated_at:now,server_counts:{briefs:(db.briefs||[]).length,tasks:(db.tasks||[]).length},sheet_rows:{briefs:(raw.briefs||[]).length,tasks:(raw.tasks||[]).length},apiInfo:{version:'demo',capabilities:['simple_core_sync_v1180']}};
      }
      case 'getModuleDataSimple': {
        const kind=String(payload.kind||''),db=LocalDB.bootstrap(user),raw=LocalDB.load(),now=Utils.isoNow(),map={hotIssues:'hotIssues',meetings:'meetings',templates:'templates',accounts:'accounts',htmlDocuments:'htmlDocuments',footages:'footages'},collection=map[kind];
        if(!collection)throw new Error('Modul demo sederhana tidak dikenal: '+kind);
        const rows=[...(db[collection]||[])];return {kind,rows,full:true,generated_at:now,server_count:rows.length,sheet_rows:(raw[collection]||[]).length};
      }
      case 'getReferencePack': {const db=LocalDB.load(),accounts=(db.accounts||[]).map(a=>({id:a.id,username:a.username||'',password:a.password||'',nama:a.nama,role:a.role,whatsapp:a.whatsapp||''})),templates=(db.templates||[]);return {accounts,templates,revisions:{accounts:'demo',templates:'demo'},generated_at:Utils.isoNow(),complete:true}}
      case 'getCoreIndexV122': {const db=LocalDB.bootstrap(user);return {cursor:1,briefs:[...(db.briefs||[])],tasks:[...(db.tasks||[])],generated_at:Utils.isoNow()}}
      case 'getSyncChangesV122': return {cursor:Number(payload.cursor||1),modules:{},refresh_modules:[],generated_at:Utils.isoNow()};
      case 'getModuleIndexV122': {const kind=String(payload.kind||''),db=LocalDB.bootstrap(user),raw=LocalDB.load(),map={briefs:'briefs',tasks:'tasks',hotIssues:'hotIssues',meetings:'meetings',accounts:'accounts',templates:'templates',htmlDocuments:'htmlDocuments',footages:'footages'},collection=map[kind];if(!collection)throw new Error('Module index demo tidak dikenal: '+kind);let rows=[...(db[collection]||raw[collection]||[])];if(kind==='accounts'&&user?.role!=='SUPERADMIN')rows=[];if(kind==='templates'&&user?.role!=='SUPERADMIN')rows=[];if(kind==='meetings'&&user?.role!=='SUPERADMIN')rows=[];if(kind==='htmlDocuments'&&!['SUPERADMIN','ANALIS'].includes(user?.role))rows=[];return {kind,rows,full:true,cursor:1,generated_at:Utils.isoNow()};}
      case 'getSyncIndex': {
        const kinds=['briefs','tasks','calendar','kanban','dashboard','hotIssues','insights','footages','meetings','reporting','templates','accounts','htmlDocuments','aistudio','health'];
        return {version:'demo',revision:'demo',modules:Object.fromEntries(kinds.map(k=>[k,{revision:'demo'}])),generated_at:Utils.isoNow(),user_role:user?.role||'SUPERADMIN'};
      }
      case 'getDashboardSummaryFast': {
        const db=LocalDB.bootstrap(user),briefs=(db.briefs||[]).filter(x=>!x.archived),tasks=(db.tasks||[]).filter(x=>!x.archived),hots=[...(db.hotIssues||[])].sort((a,b)=>String(b.tanggal||b.updated_at||'').localeCompare(String(a.tanggal||a.updated_at||'')));
        return {revision:'demo',generated_at:Utils.isoNow(),brief_total:briefs.length,task_total:tasks.length,hotIssues:{total:hots.length,critical:hots.filter(x=>['Kritis','Tinggi'].includes(String(x.urgensi||''))).length,negative:hots.filter(x=>String(x.sentimen||'').toLowerCase()==='negatif').length,rows:hots.slice(0,5)}};
      }
      case 'getModuleData': {
        const kind=String(payload.kind||''),db=LocalDB.bootstrap(user),now=Utils.isoNow();
        if(kind==='dashboard'){const data=await localCall('getDashboardSummaryFast',{});return {kind,data,full:true,revision:'demo',generated_at:now}}
        if(['calendar','kanban','reporting'].includes(kind))return {kind,rows:[],full:true,derived:true,revision:'demo',generated_at:now};
        const map={briefs:'briefs',tasks:'tasks',hotIssues:'hotIssues',meetings:'meetings',templates:'templates',accounts:'accounts',htmlDocuments:'htmlDocuments',footages:'footages'},collection=map[kind];
        if(!collection)throw new Error('Modul demo tidak dikenal: '+kind);
        return {kind,rows:[...(db[collection]||[])],deleted_ids:[],full:true,revision:'demo',generated_at:now};
      }
      case 'getCalendarWindowV123': {
        const db=LocalDB.bootstrap(user),from=String(payload.from||''),to=String(payload.to||''),inRange=v=>{const k=Utils.toDateKey(v);return !!k&&(!from||k>=from)&&(!to||k<=to)};
        const briefs=(db.briefs||[]).filter(b=>!b.archived&&(inRange(b.tanggal)||inRange(b.deadline))).map(b=>({...b,_lite:false})),ids=new Set(briefs.map(b=>String(b.id)));
        const tasks=(db.tasks||[]).filter(t=>ids.has(String(t.brief_id||''))).map(t=>({...t,_lite:false}));
        return {briefs,tasks,window:{from,to,days:42},generated_at:Utils.isoNow(),performance:{mode:'demo_calendar_40d'}};
      }
      case 'publicCalendar': return LocalDB.load().briefs.map(({id,tanggal,deadline,judul,konten_pilar,status,approval_status})=>({id,tanggal,deadline,judul,konten_pilar,status,approval_status}));
      case 'saveBrief': return LocalDB.saveBrief(payload.record,user);
      case 'patchBrief': {const db=LocalDB.load(),rec=(db.briefs||[]).find(x=>String(x.id)===String(payload.id));if(!rec)throw new Error('Brief tidak ditemukan');Object.assign(rec,payload.changes||{},{updated_at:Utils.isoNow()});LocalDB.save(db);return {record:rec,changed_fields:Object.keys(payload.changes||{})}}
      case 'verifyBriefSave': {const rec=LocalDB.load().briefs.find(x=>String(x.id)===String(payload.record?.id));return {saved:!!rec,record:rec||null}}
      case 'verifyEntityMutation': {const a=String(payload.action||''),p=payload.payload||{},db=LocalDB.load();if(a==='saveInsightSnapshot'){const snap=(db.insightSnapshots||[]).find(x=>String(x.id)===String(p.snapshot_id||'')),link=(db.contentLinks||[]).find(x=>String(x.id)===String(p.link_id||''));return {matched:!!snap,link:link||null,snapshot:snap||null,reason:snap?'matched':'not_found'}}const maps={saveTask:['tasks','save'],deleteTask:['tasks','delete'],setTaskArchive:['tasks','field'],updateTaskField:['tasks','field'],saveHotIssue:['hotIssues','save'],deleteHotIssue:['hotIssues','delete'],saveMeeting:['meetings','save'],deleteMeeting:['meetings','delete'],saveAccount:['accounts','save'],deleteAccount:['accounts','delete'],saveTemplate:['templates','save'],deleteTemplate:['templates','delete'],saveFootage:['footages','save'],deleteFootage:['footages','delete'],deleteHtmlDocument:['htmlDocuments','delete'],deleteBrief:['briefs','delete'],setBriefArchive:['briefs','field'],updateBriefField:['briefs','field'],markBriefWhatsAppSent:['briefs','wa']},m=maps[a];if(!m)return {matched:false,reason:'unsupported'};const id=String(p.record?.id||p.id||p.brief_id||''),rec=(db[m[0]]||[]).find(x=>String(x.id)===id);if(m[1]==='delete')return {matched:!rec};if(!rec)return {matched:false};if(m[1]==='field'){const field=a==='setTaskArchive'||a==='setBriefArchive'?'archived':p.field;const value=a==='setTaskArchive'||a==='setBriefArchive'?!!p.archived:p.value;return {matched:String(rec[field]??'')===String(value??''),record:rec}}if(m[1]==='wa'){const entry=Utils.parseJSON(rec.wa_sent_status,{})[p.person];return {matched:!!entry?.sent_at,record:rec}}return {matched:true,record:rec}}
      case 'deleteBrief': {const db=LocalDB.load(),id=String(payload.id||''),related=(db.tasks||[]).filter(t=>String(t.brief_id)===id),before=(db.briefs||[]).length;db.briefs=(db.briefs||[]).filter(b=>String(b.id)!==id);db.tasks=(db.tasks||[]).filter(t=>String(t.brief_id)!==id);LocalDB.save(db);return {deleted:true,brief_id:id,deleted_tasks:related.length,deleted_task_ids:related.map(t=>t.id),brief_deleted:(db.briefs||[]).length<before}}
      case 'updateBriefField': return LocalDB.updateField('briefs',payload.id,payload.field,payload.value,user,'BRIEF');
      case 'quickUpdateBriefField': return LocalDB.updateField('briefs',payload.id,payload.field,payload.value,user,'BRIEF');
      case 'setBriefArchive': return LocalDB.updateField('briefs',payload.id,'archived',!!payload.archived,user,'BRIEF');
      case 'markBriefWhatsAppSent': {const rec=LocalDB.load().briefs.find(x=>x.id===payload.brief_id);if(!rec)throw new Error('Brief tidak ditemukan');const map=Utils.parseJSON(rec.wa_sent_status,{});map[payload.person]={status:'sent',sent_at:Utils.isoNow(),sent_by:user.nama,phone:payload.phone};LocalDB.updateField('briefs',payload.brief_id,'wa_sent_status',map,user,'BRIEF');return {ok:true,version:'demo',brief_id:payload.brief_id,person:payload.person,entry:map[payload.person],wa_sent_status:map}}
      case 'saveTask': return LocalDB.genericSave('tasks',payload.record,user,'TUGAS');
      case 'deleteTask': return LocalDB.genericDelete('tasks',payload.id,user,'TUGAS');
      case 'updateTaskField': return LocalDB.updateField('tasks',payload.id,payload.field,payload.value,user,'TUGAS');
      case 'quickUpdateTaskField': return LocalDB.updateField('tasks',payload.id,payload.field,payload.value,user,'TUGAS');
      case 'setTaskArchive': return LocalDB.updateField('tasks',payload.id,'archived',!!payload.archived,user,'TUGAS');
      case 'markNotificationRead': {const db=LocalDB.load(),n=db.notifications.find(x=>x.id===payload.id);if(n)n.read=true;LocalDB.save(db);return {id:payload.id,read:true}}
      case 'markAllNotificationsRead': {const db=LocalDB.load();db.notifications.forEach(n=>n.read=true);LocalDB.save(db);return {updated:db.notifications.length}}
      case 'runBackupNow': return {name:'Backup demo lokal',created_at:Utils.isoNow()};
      case 'saveHotIssue': return LocalDB.genericSave('hotIssues',payload.record,user,'HOT');
      case 'patchHotIssue': return {record:LocalDB.patchHotIssue(payload,user)};
      case 'startHotIssueComplaint': {const db=LocalDB.load(),rec=(db.hotIssues||[]).find(x=>String(x.id)===String(payload.id));if(!rec)throw new Error('Hot Issue tidak ditemukan');if(rec.aduan_id)throw new Error('Hot Issue ini sudah menjadi aduan dengan ID '+rec.aduan_id);Object.assign(rec,{aduan_status:'Proses Menjadi Aduan',aduan_started_by:user.nama,aduan_started_by_id:user.id||'',aduan_started_at:Utils.isoNow(),aduan_form_url:'https://wadulgus.jemberkab.go.id/report/queue_reports/add',updated_at:Utils.isoNow()});LocalDB.save(db);return {record:rec}}
      case 'finalizeHotIssueComplaint': {const db=LocalDB.load(),rec=(db.hotIssues||[]).find(x=>String(x.id)===String(payload.id)),complaintId=String(payload.aduan_id||'').trim();if(!rec)throw new Error('Hot Issue tidak ditemukan');if(!complaintId)throw new Error('ID Aduan wajib diisi.');if(rec.aduan_id&&String(rec.aduan_id)!==complaintId)throw new Error('Hot Issue ini sudah terhubung dengan ID Aduan '+rec.aduan_id);Object.assign(rec,{status:'Sudah Menjadi Aduan',aduan_status:'Sudah Menjadi Aduan',aduan_id:complaintId,aduan_created_by:user.nama,aduan_created_by_id:user.id||'',aduan_created_at:rec.aduan_created_at||Utils.isoNow(),aduan_form_url:'https://wadulgus.jemberkab.go.id/report/queue_reports/add',updated_at:Utils.isoNow()});LocalDB.save(db);return {record:rec}}
      case 'cancelHotIssueComplaint': {const db=LocalDB.load(),rec=(db.hotIssues||[]).find(x=>String(x.id)===String(payload.id));if(!rec)throw new Error('Hot Issue tidak ditemukan');if(rec.aduan_id)throw new Error('Aduan yang sudah memiliki ID tidak dapat dibatalkan dari proses ini.');Object.assign(rec,{aduan_status:'',aduan_started_by:'',aduan_started_by_id:'',aduan_started_at:'',updated_at:Utils.isoNow()});LocalDB.save(db);return {record:rec}}
      case 'deleteHotIssue': return LocalDB.genericDelete('hotIssues',payload.id,user,'HOT');
      case 'saveMeeting': return LocalDB.genericSave('meetings',payload.record,user,'RAPAT');
      case 'deleteMeeting': return LocalDB.genericDelete('meetings',payload.id,user,'RAPAT');
      case 'saveAccount': return LocalDB.genericSave('accounts',payload.record,user,'AKUN');
      case 'deleteAccount': return LocalDB.genericDelete('accounts',payload.id,user,'AKUN');
      case 'saveTemplate': return LocalDB.genericSave('templates',payload.record,user,'TEMPLATE');
      case 'deleteTemplate': return LocalDB.genericDelete('templates',payload.id,user,'TEMPLATE');
      case 'saveHtmlDocument': {
        const rec={...payload.record,storage_type:'LOCAL',file_size:new Blob([payload.record.html_content||'']).size,mime_type:'text/html'};
        return LocalDB.genericSave('htmlDocuments',rec,user,'HTML');
      }
      case 'getHtmlDocumentContent': {
        const rec=LocalDB.load().htmlDocuments.find(x=>x.id===payload.id);
        if(!rec)throw new Error('Dokumen HTML tidak ditemukan.');
        return rec;
      }
      case 'deleteHtmlDocument': return LocalDB.genericDelete('htmlDocuments',payload.id,user,'HTML');
      case 'getLazyModule': {const db=LocalDB.load(),kind=String(payload.kind||'');if(kind==='htmlDocuments')return {kind,rows:db.htmlDocuments||[]};if(kind==='activity')return {kind,rows:(db.activity||[]).slice(0,100)};if(kind==='versions')return {kind,rows:(db.versions||[]).slice(0,100)};if(kind==='systemStatus')return {kind,data:{enabled:false,last_backup_at:'',retention_days:30}};return {kind,rows:[]}}
      case 'getBriefHistory': {const db=LocalDB.load();return {rows:(db.versions||[]).filter(x=>String(x.brief_id)===String(payload.brief_id)).slice(0,Number(payload.limit)||8)}}
      case 'getNotifications': {const db=LocalDB.load();return {notifications:(db.notifications||[]).slice(0,Number(payload.limit)||50),performance:{server_ms:5}}}
      case 'getFootages': {
        const db=LocalDB.load(),search=String(payload.search||'').trim().toLowerCase(),month=String(payload.month||''),limit=Math.max(1,Math.min(Number(payload.limit)||10,50)),page=Math.max(1,Number(payload.page)||1);
        let rows=[...(db.footages||[])].filter(x=>(!search||[x.judul,x.keterangan,x.link_gdrive,x.created_by].join(' ').toLowerCase().includes(search))&&(!month||String(x.tanggal||'').slice(0,7)===month));
        rows.sort((a,b)=>String(b.created_at||b.tanggal||'').localeCompare(String(a.created_at||a.tanggal||'')));
        const total=rows.length,start=(page-1)*limit;return {rows:rows.slice(start,start+limit),total,page,limit,total_pages:Math.max(1,Math.ceil(total/limit))};
      }
      case 'syncBriefRelations': {const db=LocalDB.load(),briefId=String(payload.record?.id||''),brief=(db.briefs||[]).find(x=>String(x.id)===briefId);if(Array.isArray(payload.publication_links)){const current=(db.contentLinks||[]).filter(x=>String(x.brief_id)===briefId),seen=new Set(),now=Utils.isoNow();payload.publication_links.forEach(input=>{const url=String(input.url||'').trim();if(!url)return;let rec=current.find(x=>String(x.id)===String(input.id||''))||current.find(x=>String(x.url)===url);if(!rec){rec={id:Utils.id('LNK'),brief_id:briefId,created_at:now,created_by:user.nama,last_metrics:{}};db.contentLinks=db.contentLinks||[];db.contentLinks.unshift(rec)}Object.assign(rec,{platform:input.platform||'Lainnya',account_label:input.account_label||'',url,content_id:input.content_id||'',content_type:input.content_type||'',archived:false,updated_at:now});seen.add(rec.id)});current.forEach(x=>{if(!seen.has(x.id))x.archived=true});LocalDB.save(db)}return {record:brief||payload.record||{},related_records:(db.tasks||[]).filter(x=>String(x.brief_id)===briefId),summary:{demo:true,links:Array.isArray(payload.publication_links)?payload.publication_links.length:0}}}
      case 'saveFootage': return LocalDB.genericSave('footages',payload.record,user,'FOOTAGE');
      case 'deleteFootage': return LocalDB.genericDelete('footages',payload.id,user,'FOOTAGE');
      case 'getSystemSettings': return {...(LocalDB.load().systemSettings||{}),insight_tracker:InsightTracker?.defaultSettings?.()||{},brief_defaults:Store.systemSettings?.brief_defaults||{equipment:['Kamera','Tripod','Wireless Mic','Gimbal','Lighting','Smartphone','Powerbank','Laptop'],default_selected:['Kamera','Tripod','Wireless Mic']},gemini_ai:Store.systemSettings?.gemini_ai||{enabled:false,model:'gemini-3.1-flash-lite',auto_analyze:true,configured:false,key_hint:''}};
      case 'saveSystemSettings': {const db=LocalDB.load();db.systemSettings={...(db.systemSettings||{}),[payload.key]:payload.settings||{}};LocalDB.save(db);return payload.settings||{}}
      case 'saveGeminiSettings': {const cfg={enabled:payload.enabled===true||payload.enabled==='true',model:payload.model||'gemini-3.1-flash-lite',auto_analyze:payload.auto_analyze===true||payload.auto_analyze==='true',configured:!!payload.api_key,key_hint:payload.api_key?'••••'+String(payload.api_key).slice(-4):''};Store.systemSettings=Store.systemSettings||{};Store.systemSettings.gemini_ai=cfg;return cfg}
      case 'testGeminiConnection': return {ok:true,model:payload.model||'gemini-3.1-flash-lite',message:'Mode demo: koneksi Gemini disimulasikan.'};
      case 'analyzeHotIssue': {const r=payload.record||{},text=[r.judul,r.deskripsi].join(' ').toLowerCase(),negative=/rusak|keluhan|aduan|gagal|bahaya|korban|lambat/.test(text),urgent=/darurat|korban|bencana|kebakaran|muntah darah|puting beliung/.test(text),analysis={sentimen:negative?'Negatif':'Netral',kategori:urgent?'Bencana':'Pelayanan Publik',urgensi:urgent?'Kritis':negative?'Tinggi':'Sedang',ringkasan:String(r.deskripsi||r.judul||'').slice(0,220),kata_kunci:String(r.judul||'hot issue').split(/\s+/).slice(0,5),konten_pilar:"Kabar Gus'e",rekomendasi_ai:'Verifikasi fakta, tentukan OPD terkait, dan siapkan tindak lanjut komunikasi publik.',skor_prioritas:urgent?95:negative?78:55,judul_saran:r.judul||'Hot Issue',detail:{tipe_isu:negative?'Aduan':'Informasi',opd_rekomendasi:'OPD terkait',alasan_ai:'Analisis demo lokal.'},model:'demo-gemini',analyzed_at:Utils.isoNow()};const record={...r,...analysis,ai_detail:JSON.stringify(analysis.detail),ai_model:analysis.model,ai_analyzed_at:analysis.analyzed_at};delete record.detail;return {analysis,record:payload.persist?record:null,model:analysis.model,analyzed_at:analysis.analyzed_at}};
      case 'getPublicationLinks': return {rows:(LocalDB.load().contentLinks||[]).filter(x=>String(x.brief_id)===String(payload.brief_id)&&!x.archived)};
      case 'getBriefInsight': {const db=LocalDB.load(),links=(db.contentLinks||[]).filter(x=>String(x.brief_id)===String(payload.brief_id)&&!x.archived);return {links,snapshots:(db.insightSnapshots||[]).filter(x=>String(x.brief_id)===String(payload.brief_id)),aggregate:{primary:links.reduce((s,x)=>s+Number(x.last_metrics?.reach||x.last_metrics?.views||0),0)}}}
      case 'getInsightTracker': {const db=LocalDB.load(),briefs=Object.fromEntries((db.briefs||[]).map(b=>[b.id,b])),q=String(payload.search||'').toLowerCase(),platform=String(payload.platform||''),rows=(db.contentLinks||[]).filter(x=>!x.archived&&(!q||[x.brief_id,briefs[x.brief_id]?.judul,x.url,x.account_label,x.platform].join(' ').toLowerCase().includes(q))&&(!platform||x.platform===platform)).map(x=>({...x,brief_title:briefs[x.brief_id]?.judul||''})),codes=[...new Set(rows.map(x=>String(x.brief_id||'TANPA-BRIEF')))];return {rows,total:codes.length,total_links:rows.length,page:1,total_pages:1,summary:{briefs:codes.length,links:rows.length,connected:rows.filter(x=>x.last_updated_at).length,errors:rows.filter(x=>x.last_error).length,primary:rows.reduce((s,x)=>s+Number(x.last_metrics?.reach||x.last_metrics?.views||0),0),platforms:new Set(rows.map(x=>x.platform)).size}}}
      case 'getInsightAuditExport': {const db=LocalDB.load(),briefs=Object.fromEntries((db.briefs||[]).map(b=>[b.id,b])),rows=(db.contentLinks||[]).filter(x=>!x.archived).map(x=>({...x,brief_title:briefs[x.brief_id]?.judul||'',engagement_rate:0,growth_primary:0}));return {rows,total:rows.length}}
      case 'saveInsightSnapshot': {const db=LocalDB.load(),snapshotId=String(payload.snapshot_id||Utils.id('INS')),existing=(db.insightSnapshots||[]).find(x=>String(x.id)===snapshotId),link=(db.contentLinks||[]).find(x=>x.id===payload.link_id);if(!link)throw new Error('Link tidak ditemukan');if(existing)return {link,snapshot:existing,duplicate:true};link.last_metrics=payload.metrics||{};link.last_source=payload.source||'manual';link.last_updated_at=payload.collected_at||Utils.isoNow();link.last_error='';link.score=0;link.grade='-';link.last_confidence=Number(payload.confidence_score)||0;link.last_validation_status=payload.validation_status||'';link.last_metadata=payload.raw?.metadata||{};link._sync_pending=false;db.insightSnapshots=db.insightSnapshots||[];db.insightSnapshots.unshift({id:snapshotId,link_id:link.id,brief_id:link.brief_id,platform:link.platform,collected_at:link.last_updated_at,source:link.last_source,metrics:link.last_metrics,confidence_score:link.last_confidence,validation_status:link.last_validation_status,metric_evidence:payload.metric_evidence||{},audit_summary:payload.audit_summary||{},extension_version:payload.extension_version||''});LocalDB.save(db);return {link,snapshot:db.insightSnapshots[0]}}
      case 'saveCommentCapture': {const db=LocalDB.load(),link=(db.contentLinks||[]).find(x=>String(x.id)===String(payload.link_id));if(!link)throw new Error('Link tidak ditemukan');db.commentCaptures=db.commentCaptures||[];const comments=(payload.comments||[]).slice(0,250).map((x,i)=>({id:'C'+String(i+1).padStart(4,'0'),comment_text:String(x.comment_text||x.text||'').slice(0,1600),author_hash:'demo',like_count:Number(x.like_count)||0})).filter(x=>x.comment_text);const capture={id:payload.capture_id||Utils.id('COM'),link_id:link.id,brief_id:link.brief_id,platform:link.platform,captured_at:payload.captured_at||Utils.isoNow(),capture_method:payload.capture_method||'demo',total_captured:comments.length,coverage_known:!!payload.coverage_known,sorting_method:payload.sorting_method||'visible_dom',comments_json:comments,created_at:Utils.isoNow()};db.commentCaptures.unshift(capture);LocalDB.save(db);return {capture,comments}}
      case 'getCommentIntelligence': {const db=LocalDB.load(),link=(db.contentLinks||[]).find(x=>String(x.id)===String(payload.link_id));const captures=(db.commentCaptures||[]).filter(x=>String(x.link_id)===String(payload.link_id)),analyses=(db.commentAnalyses||[]).filter(x=>String(x.link_id)===String(payload.link_id)),latest=captures[0]||null,latestAnalysis=latest?(analyses.find(x=>String(x.capture_id)===String(latest.id))||null):(analyses[0]||null);return {link,captures,analyses,latest_capture:latest,latest_analysis:latestAnalysis}}
      case 'analyzeCommentCapture': {const db=LocalDB.load(),capture=(db.commentCaptures||[]).find(x=>String(x.id)===String(payload.capture_id));if(!capture)throw new Error('Komentar tidak ditemukan');db.commentAnalyses=db.commentAnalyses||[];const texts=(capture.comments_json||[]).map(x=>String(x.comment_text||''));const negative=texts.filter(x=>/rusak|buruk|lambat|kecewa|tolong|keluhan/i.test(x)).length,positive=texts.filter(x=>/mantap|bagus|terima kasih|apresiasi/i.test(x)).length,analysis={id:Utils.id('CAI'),capture_id:capture.id,link_id:capture.link_id,brief_id:capture.brief_id,platform:capture.platform,model:'demo-gemini',prompt_version:'comment-intelligence-v1.14.0',sample_size:texts.length,sentiment_summary:{positif:positive,netral:Math.max(0,texts.length-positive-negative),negatif:negative,campuran_tidak_pasti:0},intent_summary:{apresiasi:positive,pertanyaan:0,keluhan:negative,kritik:0,usulan:0,permintaan_bantuan:0,candaan_lainnya:Math.max(0,texts.length-positive-negative)},topics:[{topic:'Respons umum',count:texts.length,sentiment_dominant:negative>positive?'Negatif':'Netral',recommended_action:'Periksa komentar yang perlu ditanggapi.'}],needs_response_count:negative,potential_complaint_count:negative,summary:'Analisis demo komentar yang terlihat.',recommendations:['Tinjau komentar negatif dan pertanyaan secara manual.'],limitations:['Mode demo tidak memakai Gemini asli.'],created_at:Utils.isoNow()};db.commentAnalyses.unshift(analysis);LocalDB.save(db);return {analysis,capture}}
      case 'getAiStudioData': {const cfg=JSON.parse(localStorage.getItem('mwg_ai_trainer_demo_v1150')||'{"rules":[],"examples":[]}');const content_pillars=Config.pillars.map((name,i)=>({id:'PIL-'+String(i+1).padStart(3,'0'),name,default_master_prompt_id:'MPR-'+String(i+1).padStart(3,'0'),status:'Aktif'}));const master_prompts=content_pillars.map((p,i)=>({id:p.default_master_prompt_id,content_pillar_id:p.id,name:`Master Prompt ${p.name}`,version:'1.0',required_sections:['Alasan','Konsep Konten','Brief untuk Host','Opening Host','Poin yang Disampaikan Host','Closing','Brief Videografer','Catatan Verifikasi'],status:'Aktif'}));return {configured:true,enabled:true,model:'demo-gemini',rules:cfg.rules||[],examples:cfg.examples||[],prompt_versions:[{feature:'Draf Brief',version:'1.0',status:'Aktif'},{feature:'Brief Coach',version:'1.0',status:'Aktif'},{feature:'Analisis Insight',version:'1.0',status:'Aktif'}],content_pillars,master_prompts,permissions:{trainer:Auth.session?.user?.role==='SUPERADMIN'},performance:{lazy:true,core_bootstrap_untouched:true}}}
      case 'repairAiStudioSetup': return {ok:true,ready:true,created_sheets:[],version:APP_VERSION};
      case 'aiDraftBriefFromHotIssue': {const h=(LocalDB.load().hotIssues||[]).find(x=>String(x.id)===String(payload.hot_issue_id))||payload.hot_issue||{},p=(Config.pillars||[]).find((_,i)=>'PIL-'+String(i+1).padStart(3,'0')===payload.content_pillar_id)||Config.pillars[0],pi=Math.max(0,Config.pillars.indexOf(p));return {feature:'Draf Brief',context_type:'HOT_ISSUE',context_id:h.id||'',model:'demo-gemini',draft:{judul:h.judul||'Draf Konten Hot Issue',tujuan:['Memberikan informasi yang jelas, faktual, dan operasional.'],detail_brief:`*Alasan:*\n• Isu membutuhkan penjelasan yang mudah dipahami masyarakat.\n\n*Konsep Konten:*\n• Sajikan konteks hanya berdasarkan data yang tersedia.\n\n*Brief untuk Host:*\n• Sampaikan isu secara netral dan tidak membuat janji yang belum terkonfirmasi.\n\n*Opening Host:*\n• Dulur, berikut informasi yang perlu diketahui terkait ${h.judul||'isu ini'}.\n\n*Poin yang Disampaikan Host:*\n• Jelaskan kronologi dan fakta yang tersedia.\n• Informasi yang belum tersedia: Perlu dikonfirmasi kepada pihak terkait.\n\n*Closing:*\n• Ikuti kanal resmi untuk pembaruan informasi.\n\n*Brief Videografer:*\n• Ambil visual lokasi dan aktivitas terkait secara natural.\n\n*Catatan Verifikasi:*\n• Perlu dikonfirmasi kepada pihak terkait.`},metadata:{content_pillar_id:payload.content_pillar_id||'PIL-'+String(pi+1).padStart(3,'0'),content_pillar_name:p,master_prompt_id:payload.master_prompt_id||'MPR-'+String(pi+1).padStart(3,'0'),master_prompt_name:`Master Prompt ${p}`,master_prompt_version:'1.0',source_id:h.id||'',generated_by:Auth.session?.user?.nama||'Demo',generated_at:Utils.isoNow(),validation_status:'VALID'},validation:{status:'VALID',errors:[],repaired:false},generated_at:Utils.isoNow()}}
      case 'aiReviewBrief': {const b=(LocalDB.load().briefs||[]).find(x=>String(x.id)===String(payload.brief_id))||payload.brief||{};return {feature:'Brief Coach',context_type:'BRIEF',context_id:b.id||'',model:'demo-gemini',review:{score:82,status:'Perlu Perbaikan Ringan',strengths:['Tujuan sudah jelas','Format produksi sudah terarah'],gaps:['CTA perlu dibuat lebih spesifik'],recommendations:['Tambahkan kebutuhan footage dan batas klaim yang perlu diverifikasi'],improved_judul:b.judul||'',improved_tujuan:b.tujuan_konten||'',improved_detail_brief:b.detail_brief||'',suggested_cta:'Ikuti kanal resmi untuk informasi dan tindak lanjut terbaru.',missing_facts_to_verify:['Pastikan angka dan status layanan terverifikasi.']},generated_at:Utils.isoNow()}}
      case 'aiAnalyzeInsightNarrative': {const b=(LocalDB.load().briefs||[]).find(x=>String(x.id)===String(payload.brief_id))||{};return {feature:'Analisis Insight',context_type:'BRIEF',context_id:b.id||'',model:'demo-gemini',aggregate:{primary:Number(b.insight_reach)||0,links:1},narrative:{executive_summary:'Performa konten demo menunjukkan respons awal yang cukup baik, tetapi perlu dibandingkan dengan kualitas interaksi dan konteks platform.',key_findings:['Insight utama telah tercatat'],strengths:['Topik relevan'],weaknesses:['Data lintas platform belum lengkap'],platform_comparison:['Mode demo tidak membaca platform nyata'],audience_response:'Respons audiens perlu dikonfirmasi melalui komentar yang berhasil diambil.',recommendations:['Perbarui insight tiap platform dan evaluasi CTA'],next_content_ideas:['Buat konten FAQ lanjutan'],limitations:['Hasil ini berasal dari mode demo.']},generated_at:Utils.isoNow()}}
      case 'aiStudioChat': return {feature:'Chat',mode:payload.mode||'Asisten Manajemen',result:{answer:'Ini jawaban demo Wadul AI Studio. Pada mode Spreadsheet, Gemini akan menjawab berdasarkan konteks yang dipilih dan aturan aktif.',action_suggestions:['Pilih Hot Issue, Brief, atau Insight untuk konteks lebih akurat.'],warnings:['Mode demo tidak mengakses Gemini asli.'],sources_used:payload.context_id?[payload.context_type+' '+payload.context_id]:[]},generated_at:Utils.isoNow()};
      case 'saveAiRule': {const cfg=JSON.parse(localStorage.getItem('mwg_ai_trainer_demo_v1150')||'{"rules":[],"examples":[]}'),r={...(payload.record||payload),id:(payload.record||payload).id||Utils.id('AIR'),updated_at:Utils.isoNow()};cfg.rules=(cfg.rules||[]).filter(x=>x.id!==r.id);cfg.rules.unshift(r);localStorage.setItem('mwg_ai_trainer_demo_v1150',JSON.stringify(cfg));return r}
      case 'deleteAiRule': {const cfg=JSON.parse(localStorage.getItem('mwg_ai_trainer_demo_v1150')||'{"rules":[],"examples":[]}');cfg.rules=(cfg.rules||[]).filter(x=>x.id!==payload.id);localStorage.setItem('mwg_ai_trainer_demo_v1150',JSON.stringify(cfg));return {deleted:true}}
      case 'saveAiExample': {const cfg=JSON.parse(localStorage.getItem('mwg_ai_trainer_demo_v1150')||'{"rules":[],"examples":[]}'),r={...(payload.record||payload),id:(payload.record||payload).id||Utils.id('AIX'),updated_at:Utils.isoNow()};cfg.examples=(cfg.examples||[]).filter(x=>x.id!==r.id);cfg.examples.unshift(r);localStorage.setItem('mwg_ai_trainer_demo_v1150',JSON.stringify(cfg));return r}
      case 'deleteAiExample': {const cfg=JSON.parse(localStorage.getItem('mwg_ai_trainer_demo_v1150')||'{"rules":[],"examples":[]}');cfg.examples=(cfg.examples||[]).filter(x=>x.id!==payload.id);localStorage.setItem('mwg_ai_trainer_demo_v1150',JSON.stringify(cfg));return {deleted:true}}
      case 'saveAiFeedback': return {saved:true,id:Utils.id('AIF')};
      case 'verifyQuickField': {const db=LocalDB.load(),rows=payload.sheet==='TUGAS'?(db.tasks||[]):(db.briefs||[]),rec=rows.find(x=>String(x.id)===String(payload.id));return {matched:!!rec&&String(rec[payload.field]||'').slice(0,10)===String(payload.value||'').slice(0,10),value:rec?.[payload.field]||''}}
      case 'healthCheck': return {version:'demo',status:'OK',latency_ms:20,revision:'demo',sheet_count:12,core_rows:(LocalDB.load().briefs.length+LocalDB.load().tasks.length),integrity:{tasks_without_account:0,tasks_without_brief:0,briefs_invalid_accounts:0,duplicate_account_ids:0,duplicate_usernames:0},error_log:{rows:[],active:0,total:0,system_24h:0,validation_24h:0,session_24h:0,permission_24h:0,noise_24h:0,historical:0,active_hours:24,suppressed_noise:0},performance:{mode:'fast_health_v1223',cache_hit:true}};
      case 'healthRelationIssues': return {rows:[],total:0,limit:Number(payload.limit||100)};
      case 'getErrorLogs': return {rows:[],total:0};
      case 'clearErrorLogs': return {cleared:0};
      case 'repairSystemCache': return {ok:true,revision:String(Date.now())};
      case 'logClientError': return {logged:true};
      case 'listBackups': return {rows:[],total:0};
      case 'restoreBackup': return {ok:true,message:'Pemulihan tidak tersedia pada demo lokal.'};
      case 'fetchMetadata': {let host='',platform='Website';try{host=new URL(payload.url).hostname.replace(/^www\./,'');platform=InsightTracker.detectPlatform(payload.url);if(platform==='Lainnya')platform='Website'}catch{}return {title:host||'Tautan sumber',caption:'',description:'',thumbnail:'',source:host,platform,source_type:platform==='Website'?'Web':'Platform',http_code:200}}
      default: throw new Error('Action tidak dikenal: '+action);
    }
  }
  const unifiedBackgroundWrite=(action,payload={},meta={})=>SIMPLE_CRUD_ACTIONS.has(action)?simpleCrudWrite(action,payload,meta):backgroundWrite(action,payload,meta);
  const unifiedFastWrite=(action,payload={})=>action==='quickUpdateBriefField'?simpleCrudWrite('updateBriefField',payload,{collection:'briefs',operation:'field',route:'calendar',id:String(payload?.id||''),label:'Update Kalender'}):action==='quickUpdateTaskField'?simpleCrudWrite('updateTaskField',payload,{collection:'tasks',operation:'field',route:'calendar',id:String(payload?.id||''),label:'Update Kalender'}):fastWrite(action,payload);
  const BRIEF_PATCH_FIELDS=['tanggal','judul','detail_brief','tujuan_konten','content_pillar_id','konten_pilar','master_prompt_id','master_prompt_name','master_prompt_version','source_id','validation_status','kategori_konten','target_audience','custom_audience','hot_issue_id','target_realistis','target_optimis','target_ambisius','petugas','petugas_ids','jobdesk','deadline','status','approval_status','link_konten','insight_reach','hasil_performa','wa_sent_status'];
  const briefPatchChanges=(record,previous)=>{const out={};BRIEF_PATCH_FIELDS.forEach(key=>{if(JSON.stringify(record?.[key]??null)!==JSON.stringify(previous?.[key]??null))out[key]=cloneSafe(record?.[key])});return out};
  const unifiedBriefWrite=async(record,previous=null)=>{
    const id=String(record?.id||''),relationPayload=briefRelationsPayload(record,previous);
    if(previous&&id){
      const changes={},ignore=new Set(['_sync_pending','_sync_error','_lite','_request_id','_expected_updated_at','_is_new','_publication_links','_primary_link']);
      Object.keys(record||{}).forEach(k=>{if(!ignore.has(k)&&JSON.stringify(record[k]??null)!==JSON.stringify(previous[k]??null))changes[k]=cloneSafe(record[k])});
      if(Object.keys(changes).length)return simpleCrudWrite('patchBrief',{id,changes,expected_updated_at:previous.updated_at||''},{collection:'briefs',operation:'patch',route:'briefs',id,previous,current:record,silent_render:true,label:'Edit Brief'});
      if(relationPayload)return simpleCrudWrite('syncBriefRelations',relationPayload,{route:'tasks',id,silent_render:true,label:'Sinkronisasi relasi Brief'});
      return {queued:true,unchanged:true,id};
    }
    return simpleCrudWrite('saveBrief',{record},{collection:'briefs',operation:'save',route:'briefs',id,previous,current:record,silent_render:true,label:'Buat Brief'});
  };
  const unifiedFootageSave=(record,previous=null)=>simpleCrudWrite('saveFootage',{record},{collection:'footages',operation:'save',route:'footages',id:String(record?.id||''),previous,label:'Simpan Footage'});
  const unifiedFootageDelete=(id,previous=null)=>simpleCrudWrite('deleteFootage',{id},{collection:'footages',operation:'delete',route:'footages',id:String(id||''),previous,label:'Hapus Footage'});
  const probeHealth=()=>jsonpCall('health',{},10000);
  const probeSession=()=>jsonpCall('sessionStatus',{},10000);

  // v1.27.6 — MINIMAL LOGIN
  // Satu jalur produksi: 1 JSONP proof. Tidak ada iframe, challenge,
  // prewarm, fallback, atau retry autentikasi.
  async function simpleLogin(username,password){
    if(isDemo())return localCall('loginSimple',{username,password});

    const u=String(username||'').trim();
    const p=String(password||'');
    if(!u||!p)throw new Error('Username dan password wajib diisi.');
    if(!window.crypto?.subtle||typeof TextEncoder==='undefined'){
      throw new Error('Browser belum mendukung login aman.');
    }

    const ts=Date.now();
    const nonce=(typeof crypto.randomUUID==='function')
      ? crypto.randomUUID()
      : (Math.random().toString(36).slice(2)+Date.now().toString(36));

    // Base credential tidak pernah dikirim sendiri.
    const baseRaw=`${u}\n${p}`;
    const baseDigest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(baseRaw));
    const baseHash=Array.from(new Uint8Array(baseDigest)).map(b=>b.toString(16).padStart(2,'0')).join('');

    const proofRaw=`${baseHash}\n${ts}\n${nonce}`;
    const proofDigest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(proofRaw));
    const proof=Array.from(new Uint8Array(proofDigest)).map(b=>b.toString(16).padStart(2,'0')).join('');

    return jsonpCall(
      'loginDirectProof',
      {username:u,ts:String(ts),nonce,proof},
      15000,
      {silentSessionExpiry:true}
    );
  }

  const inflightReads=new Map();
  function sharedRead(action,payload={},options={}){
    if(!JSONP_READ_ACTIONS.has(action)||isDemo())return call(action,payload,options);
    const key=String(Config.data.apiUrl)+'|'+String(Auth.session?.token||'')+'|'+action+'|'+JSON.stringify(payload)+'|'+JSON.stringify(options);
    if(inflightReads.has(key))return inflightReads.get(key);
    const promise=call(action,payload,options);inflightReads.set(key,promise);
    promise.finally(()=>{if(inflightReads.get(key)===promise)inflightReads.delete(key)}).catch(()=>{});return promise;
  }
  return {call:sharedRead,isDemo,isSessionError,simpleLogin,probeHealth,probeSession,getLastTransport,fastWrite:unifiedFastWrite,retryFastWrites:retrySimpleCrud,initFastSync:initSimpleCrudSync,pendingFastWrites:()=>simpleCrudLoad().filter(x=>/update.*Field/.test(x.source_action)).length,saveBriefWriteBehind:unifiedBriefWrite,retryBriefWrites:retrySimpleCrud,initBriefSync:initSimpleCrudSync,pendingBriefWrites:()=>simpleCrudLoad().filter(x=>x.source_action==='saveBrief').length,backgroundWrite:unifiedBackgroundWrite,retryMutationWrites:retrySimpleCrud,initMutationSync:initSimpleCrudSync,pendingMutationWrites:()=>simpleCrudLoad().length,reconcilePendingRows:(collection,rows)=>reconcileSimpleCrudRows(collection,reconcilePendingRows(collection,rows)),reconcileBriefRows:rows=>reconcileSimpleCrudRows('briefs',reconcileBriefRows(rows)),initFootageSimpleSync:initSimpleCrudSync,saveFootageSimple:unifiedFootageSave,deleteFootageSimple:unifiedFootageDelete,retryFootageSimple:retrySimpleCrud,reconcileFootageRows:rows=>reconcileSimpleCrudRows('footages',rows),initSimpleCrudSync,simpleCrudWrite,retrySimpleCrud,getBriefSyncState:id=>simpleCrudLoad().filter(x=>String(x.meta?.id||x.payload?.record?.id||'')===String(id)&&(!x.user_id||String(x.user_id)===String(Auth.session?.user?.id||Auth.session?.user?.username||''))).map(x=>({action:x.source_action,phase:x.phase,error:String(x.last_error||'')})),pendingSimpleCrud:()=>simpleCrudLoad().length,pendingInsightSnapshots:()=>simpleCrudLoad().filter(x=>x.source_action==='saveInsightSnapshot').map(x=>({payload:cloneSafe(x.payload),attempts:Number(x.attempts)||0,last_error:String(x.last_error||''),created_at:Number(x.created_at)||0}))};
})();

/* ================================================================
   AUTH MODULE
================================================================ */

const Permissions = (() => {
  const PRESETS={
    SUPERADMIN:['*'],
    ANALIS:['dashboard.view','brief.view','brief.create','brief.edit','task.view_own','task.create','task.edit_own','calendar.view','calendar.create','hotissue.view','hotissue.create','hotissue.edit','meeting.view','report.view','report.export','html.view','html.manage','footage.view','footage.create','footage.edit','insight.view','insight.manage','ai.use','listening.view','listening.convert','template.view'],
    STAF:['dashboard.view','task.view_own','task.create','task.edit_own','calendar.view','report.view','footage.view','footage.create','footage.edit','insight.view','listening.view']
  };
  const MODULES=[
    ['dashboard','Dashboard',['view']],
    ['brief','Brief',['view','create','edit','archive']],
    ['task','Tugas',['view_own','view_all','create','edit_own','edit_all','archive']],
    ['calendar','Kalender',['view','create','edit','archive']],
    ['hotissue','Hot Issue',['view','create','edit','archive']],
    ['meeting','Rapat',['view','create','edit']],
    ['report','Reporting',['view','export']],
    ['html','HTML Analis',['view','manage']],
    ['footage','Footage',['view','create','edit','delete']],
    ['insight','Insight Tracker',['view','manage']],
    ['ai','Wadul AI Studio',['use','manage']],
    ['listening','Social Listening',['view','convert','manage']],
    ['template','Template Brief',['view','manage']],
    ['activity','Activity Log',['view']],
    ['account','Akun',['view','manage_permissions']],
    ['health','Kesehatan Sistem',['view','repair']],
    ['backup','Backup',['manage']],
    ['settings','Pengaturan',['view','edit']]
  ];
  const preset=role=>new Set(PRESETS[String(role||'STAF').toUpperCase()]||[]);
  const normalize=arr=>Array.isArray(arr)?arr.map(String).filter(Boolean):[];
  function effective(user){
    if(!user)return new Set();
    const own=normalize(user.permissions);
    if(own.includes('*'))return new Set(['*']);
    if(user.permissions_override===true)return new Set(own);
    if(own.length)return new Set(own);
    return preset(user.role);
  }
  function has(user,perm){
    const set=effective(user); return set.has('*')||set.has(perm);
  }
  function labelKey(m,a){return `${m}.${a}`}
  return {PRESETS,MODULES,preset,normalize,effective,has,labelKey};
})();

const Auth = (() => {
  // v1.22.7: login persisten per perangkat. Menutup tab/browser tidak menghapus sesi.
  // Sesi hanya dihapus saat Logout atau token benar-benar dicabut di server.
  const KEY='govcms_session_persistent_v1227';
  const LEGACY_KEY='govcms_session_v1';
  const readStored=()=>{
    let stored=null;
    try{stored=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
    // Migrasi sesi aktif versi lama tanpa meminta login ulang saat update.
    if(!stored){try{stored=JSON.parse(sessionStorage.getItem(LEGACY_KEY)||'null')}catch{}if(stored){try{localStorage.setItem(KEY,JSON.stringify(stored))}catch{}}}
    try{sessionStorage.removeItem(LEGACY_KEY)}catch{}
    return stored&&stored.token&&stored.user?stored:null;
  };
  let session=readStored();
  const clearLocal=()=>{try{localStorage.removeItem(KEY)}catch{}try{sessionStorage.removeItem(LEGACY_KEY)}catch{}};
  const set=s=>{
    session=s;Auth.session=s;
    if(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}}
    else clearLocal();
  };
  const login=async(username,password)=>{
    if(typeof BackgroundSyncManager!=='undefined')BackgroundSyncManager.reset?.();
    if(typeof ReferenceManager!=='undefined')ReferenceManager.reset?.();
    if(typeof Store!=='undefined')Store.resetSession?.();

    // v1.27.6: satu jalur login produksi, satu request JSONP proof.
    const out=await API.simpleLogin(username,password);
    const s=out?.session||out;

    if(!s?.token||!s?.user)throw new Error('Respons login tidak memuat sesi yang valid.');
    if(out?.version&&typeof Store!=='undefined')Store.apiInfo={...(Store.apiInfo||{}),version:String(out.version)};
    set(s);

    // Semua data aplikasi dimuat setelah shell CMS tampil.
    // Login tidak menunggu reference pack, api info, template, atau modul lain.
    setTimeout(()=>{API.retryFastWrites?.();API.retryBriefWrites?.()},120);
    return s
  };
  let expiring=false;
  const expire=(message='Sesi tidak lagi valid. Silakan masuk kembali.')=>{
    if(expiring||!session)return;expiring=true;
    clearLocal();session=null;Auth.session=null;try{BackgroundSyncManager?.reset?.();ReferenceManager?.reset?.()}catch{}
    // Normalnya tidak terjadi karena sesi server persisten sampai Logout.
    // Jalur ini hanya untuk token yang dicabut/invalid atau akun yang tidak lagi dapat digunakan.
    try{Utils.toast(message,'warning')}catch{}
    setTimeout(()=>{try{location.hash='';App.renderLogin()}finally{expiring=false}},250);
  };
  const logout=()=>{
    const token=String(session?.token||'');
    // Kirim revoke sebelum state lokal dibersihkan. Tidak memblokir UX Logout.
    if(token&&!API.isDemo()){try{API.call('logoutSession',{}, {skipQueue:true,silentSessionExpiry:true}).catch(()=>{})}catch{}}
    clearLocal();session=null;Auth.session=null;
    try{BackgroundSyncManager?.reset?.();ReferenceManager?.reset?.()}catch{}
    Store.resetSession?.();location.hash='';if(typeof OfflineQueue!=='undefined')OfflineQueue.render();App.renderLogin();
  };
  const can=(...roles)=>!!session&&roles.includes(session.user.role);
  const has=perm=>!!session&&Permissions.has(session.user,perm);
  const hasAny=(...perms)=>perms.some(has);
  const setPermissions=(permissions,override=session?.user?.permissions_override)=>{if(!session)return;session.user.permissions=Permissions.normalize(permissions);session.user.permissions_override=override===true;set(session)};
  const refreshPermissions=async()=>{if(!session||API.isDemo())return session?.user?.permissions||[];try{const out=await API.call('getMyPermissions',{}, {skipQueue:true});if(Array.isArray(out?.permissions)){setPermissions(out.permissions,out.permissions_override);return out.permissions}}catch(e){console.warn('Permission refresh:',e)}return session?.user?.permissions||[]};
  return {session,login,logout,expire,can,has,hasAny,setPermissions,refreshPermissions,set};
})()

/* ================================================================
   CLIENT CACHE — v1.22.0 SINGLE INDEXEDDB
   Satu cache data saja. localStorage hanya dipakai oleh preferensi/draft/queue kecil.
================================================================ */
const ClientCache = (() => {
  const DB_NAME='media_wg_client_cache_v122', STORE_NAME='kv';let dbPromise=null;
  const userKey=()=>`${Config.data.apiUrl}|${Auth.session?.user?.id||Auth.session?.user?.username||'guest'}`;
  const moduleKey=kind=>`${userKey()}|module|${kind}`;
  const detailKey=(kind,id)=>`${userKey()}|detail|${kind}|${id}`;
  const metaKey=name=>`${userKey()}|meta|${name}`;
  function rowSignature(rows){let h=2166136261>>>0;for(const row of(rows||[])){const s=`${row?.id||''}|${row?.updated_at||row?.created_at||''}\n`;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}}return `${(rows||[]).length}:${h.toString(16)}`}
  function openDb(){if(!('indexedDB'in window))return Promise.resolve(null);if(dbPromise)return dbPromise;dbPromise=new Promise(resolve=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE_NAME))r.result.createObjectStore(STORE_NAME)};r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve(null)});return dbPromise}
  async function read(key){const db=await openDb();if(!db)return null;return new Promise(resolve=>{try{const tx=db.transaction(STORE_NAME,'readonly'),r=tx.objectStore(STORE_NAME).get(key);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null)}catch{resolve(null)}})}
  async function write(key,value){const db=await openDb();if(!db)return false;return new Promise(resolve=>{try{const tx=db.transaction(STORE_NAME,'readwrite');tx.objectStore(STORE_NAME).put(value,key);tx.oncomplete=()=>resolve(true);tx.onerror=()=>resolve(false)}catch{resolve(false)}})}
  async function del(key){const db=await openDb();if(!db)return false;return new Promise(resolve=>{try{const tx=db.transaction(STORE_NAME,'readwrite');tx.objectStore(STORE_NAME).delete(key);tx.oncomplete=()=>resolve(true);tx.onerror=()=>resolve(false)}catch{resolve(false)}})}
  async function readLegacyModule(kind){
    if(!('indexedDB'in window))return null;const key=`${Config.data.apiUrl}|${Auth.session?.user?.id||Auth.session?.user?.username||Auth.session?.user?.nama||'guest'}|module|${kind}`;
    const fromDb=await new Promise(resolve=>{try{const r=indexedDB.open('media_wg_client_cache_v190',1);r.onupgradeneeded=()=>resolve(null);r.onerror=()=>resolve(null);r.onsuccess=()=>{const db=r.result;if(!db.objectStoreNames.contains('snapshots')){db.close();resolve(null);return}try{const tx=db.transaction('snapshots','readonly'),q=tx.objectStore('snapshots').get(key);q.onsuccess=()=>{const v=q.result||null;db.close();resolve(v)};q.onerror=()=>{db.close();resolve(null)}}catch{db.close();resolve(null)}}}catch{resolve(null)}});
    if(fromDb)return fromDb;
    try{const localKey='mwg_snapshot_v190_'+btoa(unescape(encodeURIComponent(key))).slice(0,120);return JSON.parse(localStorage.getItem(localKey)||'null')}catch{return null}
  }
  async function getModule(kind){const current=await read(moduleKey(kind));if(current)return current;const legacy=await readLegacyModule(kind);if(!legacy)return null;const payload=legacy.payload||legacy.data||legacy;if(!Array.isArray(payload?.rows))return null;const migrated={version:APP_VERSION,migrated_from:'v1.21',saved_at:Date.now(),...legacy,payload:{...payload,full:true,complete_index:true}};await write(moduleKey(kind),migrated);return migrated}
  async function setModule(kind,value){return write(moduleKey(kind),{version:APP_VERSION,saved_at:Date.now(),...(value||{})})}
  async function removeModule(kind){return del(moduleKey(kind))}
  async function getMeta(name){return read(metaKey(name))}
  async function setMeta(name,value){return write(metaKey(name),{saved_at:Date.now(),...(value||{})})}
  async function getDetail(kind,id){return read(detailKey(kind,id))}
  async function setDetail(kind,id,value){return write(detailKey(kind,id),{saved_at:Date.now(),record:value})}
  async function removeDetail(kind,id){return del(detailKey(kind,id))}
  async function get(){return null} async function set(){return true} async function remove(){return true}
  async function getForLogin(){return null} async function rememberLogin(){return true}
  function verifyIntegrity(){return true}
  return {get,set,remove,getModule,setModule,removeModule,getMeta,setMeta,getDetail,setDetail,removeDetail,getForLogin,rememberLogin,verifyIntegrity,rowSignature};
})();

/* Legacy fast cache intentionally disabled in v1.22.0. */
const FastModuleCache={get:()=>null,set:()=>false,remove:()=>{}};

/* ================================================================
   STORE MODULE
================================================================ */
const Store={briefs:[],tasks:[],myBriefs:null,myTasks:null,hotIssues:[],meetings:[],accounts:[],templates:[],htmlDocuments:[],footages:[],footageMeta:null,dashboardSummary:null,systemSettings:{},notifications:[],activity:[],versions:[],systemStatus:null,apiInfo:null,performance:null,revision:'',loaded:false,coreLoaded:false,lightLoaded:false,cacheHydrated:false,fromCache:false,lastSyncAt:'',lastFullSyncAt:'',loadingPromise:null,moduleReady:{},moduleMeta:{},syncIndex:null,lazyLoaded:{htmlDocuments:false,footages:false,activity:false,versions:false,systemStatus:false},lazyCacheOnly:{},lazyPromises:{},_briefMap:new Map(),_taskMap:new Map(),_tasksByBrief:new Map(),_accountMap:new Map(),_hotIssueMap:new Map(),_cachePersistTimer:0,_cacheDirty:new Set(),referenceReady:false,
  cleanPersonNames(value){
    const out=[];
    const walk=v=>{
      if(Array.isArray(v)){v.forEach(walk);return}
      if(v&&typeof v==='object'){walk(v.nama??v.petugas??'');return}
      let s=String(v??'').trim();if(!s)return;
      for(let i=0;i<3;i++){
        if(!/^(?:["'\[{])/.test(s))break;
        try{const parsed=JSON.parse(s);if(parsed===s)break;walk(parsed);return}catch{break}
      }
      s=s.replace(/^["']+|["']+$/g,'').trim();
      if(!s||/^(?:\[\]|\{\}|null|undefined)$/i.test(s))return;
      out.push(s)
    };
    walk(value);return out
  },
  snapshot(){
    const keys=['briefs','tasks','myBriefs','myTasks','hotIssues','meetings','accounts','templates','footages','footageMeta','systemSettings','notifications','apiInfo','performance','revision','lastFullSyncAt'];
    const data={};keys.forEach(k=>data[k]=this[k]);
    data.core_loaded=true;return {version:APP_VERSION,saved_at:Date.now(),data};
  },
  apply(data,fromCache=false){
    if(!data)return false;
    const payload=data.data||data,partial=payload.partial===true||payload.core_loaded===false;
    Object.keys(payload).forEach(k=>{if(payload[k]===undefined)return;const rows=payload[k];if(Array.isArray(rows)&&['briefs','tasks','hotIssues','meetings','accounts','templates','htmlDocuments','footages'].includes(k)){this[k]=k==='briefs'?API.reconcileBriefRows(rows):API.reconcilePendingRows(k,rows)}else this[k]=rows});
    if(!partial){
      this.coreLoaded=true;
      this.lastFullSyncAt=payload.performance?.generated_at||new Date().toISOString();
    }else{
      this.lightLoaded=true;
    }
    this.rebuildIndexes();
    this.loaded=true;this.fromCache=fromCache;
    this.lastSyncAt=payload.performance?.generated_at||new Date().toISOString();
    return true
  },
  mergeRows(collection,rows){
    if(!Array.isArray(rows)||!rows.length)return;
    const current=Array.isArray(this[collection])?this[collection]:[],map=new Map(current.map(x=>[String(x.id),x]));
    rows.forEach(row=>{if(!row||!row.id)return;const key=String(row.id);map.set(key,{...(map.get(key)||{}),...row})});
    this[collection]=[...map.values()];
    this.markDirty(collection);this.rebuildIndexes(collection);
  },
  applyDelta(data){
    if(!data||data.not_modified)return false;
    this.mergeRows('briefs',API.reconcileBriefRows(data.briefs||[]));
    this.mergeRows('tasks',API.reconcilePendingRows('tasks',data.tasks||[]));
    if(Array.isArray(data.notifications))this.notifications=data.notifications;
    if(data.revision)this.revision=data.revision;
    this.lastSyncAt=data.generated_at||new Date().toISOString();
    this.persistCache().catch(()=>{});
    return true
  },
  rebuildIndexes(kind=''){
    if(!kind||kind==='briefs')this._briefMap=new Map((this.briefs||[]).map(x=>[String(x.id),x]));
    if(!kind||kind==='accounts')this._accountMap=new Map((this.accounts||[]).map(x=>[String(x.id),x]));
    if(!kind||kind==='hotIssues')this._hotIssueMap=new Map((this.hotIssues||[]).map(x=>[String(x.id),x]));
    if(!kind||kind==='tasks'){
      this._taskMap=new Map((this.tasks||[]).map(x=>[String(x.id),x]));this._tasksByBrief=new Map();
      (this.tasks||[]).forEach(t=>{const key=String(t.brief_id||'');if(!key)return;const rows=this._tasksByBrief.get(key)||[];rows.push(t);this._tasksByBrief.set(key,rows)})
    }
  },
  briefById(id){return this._briefMap.get(String(id))||null},
  taskById(id){return this._taskMap.get(String(id))||null},
  tasksForBrief(id){return this._tasksByBrief.get(String(id))||[]},
  hotIssueById(id){return this._hotIssueMap.get(String(id))||null},
  isModuleReady(kind){return !!this.moduleReady?.[kind]},
  removeIds(collection,ids){if(!Array.isArray(ids)||!ids.length)return;const gone=new Set(ids.map(String));this[collection]=(this[collection]||[]).filter(x=>!gone.has(String(x?.id||'')));this.markDirty(collection);this.rebuildIndexes()},
  markDirty(kind){if(['briefs','tasks','hotIssues','meetings','accounts','templates','htmlDocuments','footages'].includes(String(kind||'')))this._cacheDirty.add(String(kind))},
  markModule(kind,meta={}){
    this.moduleReady[kind]=true;this.moduleMeta[kind]={...(this.moduleMeta[kind]||{}),...meta,ready_at:new Date().toISOString()};
    if(this.moduleReady.briefs&&this.moduleReady.tasks)this.coreLoaded=true;
  },
  async hydrateModule(kind){
    if(!Auth.session||API.isDemo())return false;
    const cached=await ClientCache.getModule(kind);if(!cached)return false;
    const payload=cached.payload||cached.data||cached;
    this.applyModule(kind,payload,true);
    this.moduleMeta[kind]={...(this.moduleMeta[kind]||{}),revision:String(cached.revision||payload.revision||''),generated_at:String(cached.generated_at||payload.generated_at||''),from_cache:true,saved_at:cached.saved_at||0,cache_signature:String(cached.integrity?.signature||'')};
    return true
  },
  applyModule(kind,payload={},fromCache=false){
    if(!payload||payload.not_modified){this.markModule(kind,{revision:String(payload?.revision||this.moduleMeta?.[kind]?.revision||''),from_cache:fromCache});return false}
    const rows=Array.isArray(payload.rows)?payload.rows:[];
    const full=payload.full!==false;
    const assignRows=(collection,reconcile)=>{
      const ready=reconcile?reconcile(rows):rows;
      if(full)this[collection]=ready;else this.mergeRows(collection,ready);
      if(Array.isArray(payload.deleted_ids)&&payload.deleted_ids.length)this.removeIds(collection,payload.deleted_ids);
    };
    if(kind==='briefs'){
      assignRows('briefs',API.reconcileBriefRows);if(Auth.session?.user?.role!=='SUPERADMIN')this.myBriefs=this.briefs;else this.myBriefs=null;
    }else if(kind==='tasks'){
      assignRows('tasks',r=>API.reconcilePendingRows('tasks',r));if(Auth.session?.user?.role!=='SUPERADMIN')this.myTasks=this.tasks;else this.myTasks=null;
    }else if(kind==='hotIssues'){assignRows('hotIssues',r=>API.reconcilePendingRows('hotIssues',r));if(payload.systemSettings)this.systemSettings=payload.systemSettings}
    else if(kind==='meetings')assignRows('meetings',r=>API.reconcilePendingRows('meetings',r));
    else if(kind==='accounts')assignRows('accounts',r=>API.reconcilePendingRows('accounts',r));
    else if(kind==='templates')assignRows('templates',r=>API.reconcilePendingRows('templates',r));
    else if(kind==='htmlDocuments')assignRows('htmlDocuments',r=>API.reconcilePendingRows('htmlDocuments',r));
    else if(kind==='footages'){assignRows('footages',API.reconcileFootageRows);this.footageMeta=payload.meta||this.footageMeta}
    else if(kind==='dashboard')this.dashboardSummary=payload.data||payload.summary||payload;
    else if(kind==='health')this.systemStatus=payload.data||payload.systemStatus||payload;
    else if(kind==='systemSettings')this.systemSettings=payload.data||payload.systemSettings||payload;
    if(payload.apiInfo)this.apiInfo={...(this.apiInfo||{}),...payload.apiInfo};
    if(payload.revision)this.revision=String(payload.revision);
    this.rebuildIndexes(kind);this.loaded=true;this.fromCache=fromCache;this.lastSyncAt=payload.generated_at||new Date().toISOString();
    this.markModule(kind,{revision:String(payload.revision||''),generated_at:String(payload.generated_at||''),from_cache:fromCache,full});
    return true
  },
  cacheProjection(kind,rows){
    rows=Array.isArray(rows)?rows:[];
    if(kind==='briefs')return rows.map(b=>({id:b.id,tanggal:b.tanggal,judul:b.judul,content_pillar_id:b.content_pillar_id,konten_pilar:b.konten_pilar,kategori_konten:b.kategori_konten,hot_issue_id:b.hot_issue_id,petugas:Array.isArray(b.petugas)?b.petugas:[],petugas_ids:Array.isArray(b.petugas_ids)?b.petugas_ids:[],jobdesk:Array.isArray(b.jobdesk)?b.jobdesk:[],deadline:b.deadline,status:b.status,approval_status:b.approval_status,status_updated_by:b.status_updated_by||'',status_updated_by_id:b.status_updated_by_id||'',status_updated_at:b.status_updated_at||'',link_konten:b.link_konten,insight_reach:b.insight_reach,target_realistis:b.target_realistis,target_optimis:b.target_optimis,target_ambisius:b.target_ambisius,created_by:b.created_by,created_at:b.created_at,updated_at:b.updated_at,archived:!!b.archived,archived_at:b.archived_at||'',archived_by:b.archived_by||'',_lite:true}));
    if(kind==='tasks')return rows.map(t=>({id:t.id,brief_id:t.brief_id,judul_tugas:t.judul_tugas,petugas:t.petugas,petugas_id:t.petugas_id,jobdesk:t.jobdesk,deadline:t.deadline,prioritas:t.prioritas,status:t.status,status_updated_by:t.status_updated_by||'',status_updated_by_id:t.status_updated_by_id||'',status_updated_at:t.status_updated_at||'',created_by:t.created_by,created_at:t.created_at,updated_at:t.updated_at,archived:!!t.archived,archived_at:t.archived_at||'',archived_by:t.archived_by||'',_lite:true}));
    if(kind==='hotIssues')return rows.map(h=>({id:h.id,tanggal:h.tanggal,judul:h.judul,link:h.link,sumber:h.sumber,status:h.status,status_updated_by:h.status_updated_by||'',status_updated_by_id:h.status_updated_by_id||'',status_updated_at:h.status_updated_at||'',sentimen:h.sentimen,kategori:h.kategori,urgensi:h.urgensi,ringkasan:h.ringkasan,rekomendasi_ai:h.rekomendasi_ai,created_by:h.created_by,created_at:h.created_at,updated_at:h.updated_at,_lite:true}));
    if(kind==='htmlDocuments')return rows.map(x=>({...x,html_content:'',_lite:true}));
    return rows;
  },
  async persistModule(kind,payload){
    if(!Auth.session||API.isDemo())return false;
    const map={briefs:'briefs',tasks:'tasks',hotIssues:'hotIssues',meetings:'meetings',templates:'templates',accounts:'accounts',htmlDocuments:'htmlDocuments',footages:'footages'},collection=map[kind];
    let cachePayload=payload||{};
    const previousComplete=!!this.moduleMeta?.[kind]?.complete_index;
    const completeIndex=payload?.complete_index===true||payload?.full===true||previousComplete;
    if(collection&&Array.isArray(this[collection])){const projected=this.cacheProjection(kind,this[collection]);cachePayload={...(payload||{}),rows:projected,full:true,complete_index:completeIndex,deleted_ids:[],server_count:Number.isFinite(Number(payload?.server_count))?Number(payload.server_count):projected.length};}
    const meta={revision:String(payload?.revision||this.moduleMeta?.[kind]?.revision||''),generated_at:String(payload?.generated_at||this.moduleMeta?.[kind]?.generated_at||''),complete_index:completeIndex,payload:cachePayload};
    const sig=collection&&Array.isArray(this[collection])?ClientCache.rowSignature(this[collection]):'';
    this.moduleMeta[kind]={...(this.moduleMeta[kind]||{}),revision:meta.revision,generated_at:meta.generated_at,complete_index:completeIndex,cache_signature:sig};
    this._cacheDirty.delete(kind);return ClientCache.setModule(kind,meta)
  },
  async hydrateCache(){
    if(this.cacheHydrated||!Auth.session||API.isDemo())return false;
    this.cacheHydrated=true;
    const cached=await ClientCache.get();
    if(!cached||!cached.data)return false;
    if(cached.version&&cached.version.split('.')[0]!==APP_VERSION.split('.')[0])return false;
    return this.apply(cached,true)
  },
  async persistCache(kind=''){
    if(!Auth.session||API.isDemo())return false;
    if(kind)this.markDirty(kind);
    if(!this._cacheDirty.size)return true;
    clearTimeout(this._cachePersistTimer);
    this._cachePersistTimer=setTimeout(()=>{
      const flush=()=>{
        const when=new Date().toISOString(),targets=[...this._cacheDirty].filter(k=>['briefs','tasks','hotIssues','meetings','accounts','templates','htmlDocuments','footages'].includes(k));
        targets.forEach(k=>{
          const rows=this.cacheProjection(k,Array.isArray(this[k])?this[k]:[]),sig=ClientCache.rowSignature(rows),old=String(this.moduleMeta?.[k]?.cache_signature||'');
          if(sig===old){this._cacheDirty.delete(k);return}
          this.persistModule(k,{kind:k,rows,full:true,complete_index:!!this.moduleMeta?.[k]?.complete_index,revision:this.moduleMeta?.[k]?.revision||'',generated_at:when}).catch(()=>{});
        });
      };
      if('requestIdleCallback' in window)requestIdleCallback(flush,{timeout:1200});else setTimeout(flush,0);
    },650);
    return true
  },
  async clearCache(){this.cacheHydrated=false;clearTimeout(this._cachePersistTimer);await Promise.all([ClientCache.remove(),ClientCache.removeModule('briefs'),ClientCache.removeModule('tasks')])},
  resetSession(){
    clearTimeout(this._cachePersistTimer);
    Object.assign(this,{briefs:[],tasks:[],myBriefs:null,myTasks:null,hotIssues:[],meetings:[],accounts:[],templates:[],htmlDocuments:[],footages:[],footageMeta:null,dashboardSummary:null,systemSettings:{},notifications:[],activity:[],versions:[],systemStatus:null,apiInfo:null,performance:null,revision:'',loaded:false,coreLoaded:false,lightLoaded:false,cacheHydrated:false,fromCache:false,lastSyncAt:'',lastFullSyncAt:'',loadingPromise:null,moduleReady:{},moduleMeta:{},syncIndex:null,lazyLoaded:{htmlDocuments:false,footages:false,activity:false,versions:false,systemStatus:false},lazyCacheOnly:{},lazyPromises:{},referenceReady:false});this._cacheDirty=new Set();
    this.rebuildIndexes();
  },
  async load({force=false}={}){
    // v1.18.0: satu jalur refresh saja. Jangan kembali ke bootstrap/revision/delta lama karena itu sumber cache kosong/stale.
    if(this.loadingPromise)return this.loadingPromise;
    this.loadingPromise=(async()=>{
      if(typeof BackgroundSyncManager!=='undefined'){
        if(force){await BackgroundSyncManager.refreshAll();return this}
        await BackgroundSyncManager.refreshCore();return this
      }
      const out=await API.call('getWorkspaceLite',{}, {skipQueue:true});
      const when=out?.generated_at||new Date().toISOString();
      this.applyModule('briefs',{kind:'briefs',rows:out?.briefs||[],full:true,generated_at:when},false);
      this.applyModule('tasks',{kind:'tasks',rows:out?.tasks||[],full:true,generated_at:when},false);
      this.coreLoaded=true;this.loaded=true;this.lastSyncAt=when;this.persistCache().catch(()=>{});return this
    })().finally(()=>{this.loadingPromise=null});
    return this.loadingPromise
  },
  async loadCore(options={}){return this.load(options)},
  hydrateModuleCache(kind){
    if(!kind||this.lazyLoaded[kind])return false;
    const cached=FastModuleCache.get(kind,kind==='htmlDocuments'?1800000:600000);if(!cached)return false;
    if(kind==='systemStatus')this.systemStatus=cached.data||cached;
    else{const rows=Array.isArray(cached.rows)?cached.rows:(Array.isArray(cached)?cached:[]);this[kind]=['htmlDocuments','footages'].includes(kind)?API.reconcilePendingRows(kind,rows):rows;}
    this.lazyLoaded[kind]=true;this.lazyCacheOnly[kind]=true;return true
  },
  async fetchLazy(kind){
    const out=await API.call('getLazyModule',{kind});
    if(kind==='systemStatus')this.systemStatus=out?.data||out?.systemStatus||null;
    else{const rows=Array.isArray(out?.rows)?out.rows:[];this[kind]=['htmlDocuments','footages'].includes(kind)?API.reconcilePendingRows(kind,rows):rows;}
    this.lazyLoaded[kind]=true;this.lazyCacheOnly[kind]=false;FastModuleCache.set(kind,kind==='systemStatus'?{data:this.systemStatus}:{rows:this[kind]});
    window.dispatchEvent(new CustomEvent('mwg:module-updated',{detail:{kind}}));
    return kind==='systemStatus'?this.systemStatus:this[kind]
  },
  async loadLazy(kind,{force=false}={}){
    if(!kind)return null;
    if(this.lazyLoaded[kind]&&!force&&!this.lazyCacheOnly[kind])return kind==='systemStatus'?this.systemStatus:this[kind];
    if(!force&&this.hydrateModuleCache(kind)){
      if(!this.lazyPromises[kind])this.lazyPromises[kind]=this.fetchLazy(kind).catch(()=>kind==='systemStatus'?this.systemStatus:this[kind]).finally(()=>{delete this.lazyPromises[kind]});
      return kind==='systemStatus'?this.systemStatus:this[kind]
    }
    if(this.lazyPromises[kind])return this.lazyPromises[kind];
    this.lazyPromises[kind]=this.fetchLazy(kind).finally(()=>{delete this.lazyPromises[kind]});
    return this.lazyPromises[kind]
  },
  hasCapability(name){return API.isDemo()||!!(this.apiInfo?.capabilities||[]).includes(name)},
  _apiInfoPromise:null,
  async refreshApiInfo(force=false){
    if(API.isDemo()){this.apiInfo={version:'demo',capabilities:['archive_brief_task']};return this.apiInfo}
    if(!force&&this.apiInfo?.version&&Array.isArray(this.apiInfo?.capabilities))return this.apiInfo;
    if(this._apiInfoPromise)return this._apiInfoPromise;
    this._apiInfoPromise=(async()=>{
      const h=await API.probeHealth();
      if(h&&typeof h==='object'){
        const oldCaps=Array.isArray(this.apiInfo?.capabilities)?this.apiInfo.capabilities:[];
        this.apiInfo={...(this.apiInfo||{}),...h,capabilities:Array.isArray(h.capabilities)?h.capabilities:oldCaps};
        ClientCache.setMeta('api_info',{apiInfo:this.apiInfo}).catch(()=>{});
        window.dispatchEvent(new CustomEvent('mwg:api-info',{detail:this.apiInfo}));
      }
      return this.apiInfo;
    })().finally(()=>{this._apiInfoPromise=null});
    return this._apiInfoPromise;
  },
  async ensureCapability(name){
    if(API.isDemo()||this.hasCapability(name))return true;
    try{await this.refreshApiInfo(true)}catch(e){console.warn('Capability probe gagal:',e)}
    return this.hasCapability(name);
  },
  staffNames(){return this.accountOptions().map(a=>a.nama)},
  accountOptions(){
    const seen=new Set();
    return (this.accounts||[]).filter(a=>a&&a.id&&this.cleanPersonNames(a.nama).length&&StaffRoster.isActive(a)).map(a=>{
      const nama=this.cleanPersonNames(a.nama)[0];return {id:String(a.id),nama,role:String(a.role||''),whatsapp:a.whatsapp||'',status_staf:StaffRoster.employmentStatus(a)}
    }).filter(a=>{if(seen.has(a.id))return false;seen.add(a.id);return true}).sort((a,b)=>a.nama.localeCompare(b.nama,'id-ID'))
  },
  accountById(id){return this._accountMap.get(String(id))||(this.accounts||[]).find(a=>String(a.id)===String(id))||null},
  accountByName(name){const target=this.cleanPersonNames(name)[0]?.toLowerCase()||'';return (this.accounts||[]).find(a=>(this.cleanPersonNames(a.nama)[0]?.toLowerCase()||'')===target)||null}
};


/* ================================================================
   REFERENCE MANAGER — v1.21.0 STABILIZATION
   Akun/template adalah dependency editor, bukan data latar opsional.
================================================================ */
const ReferenceManager=(()=>{
  let promise=null,lastOwner='';
  const MAX_AGE=60000;
  const identity=()=>Auth.session?`${Config.data.apiUrl}|${Auth.session.user?.id||''}|${Auth.session.token}`:'';
  const required=()=>Auth.has('template.view')||Auth.has('account.view')?['accounts','templates']:['accounts'];
  function ready(){return required().every(k=>Store.isModuleReady(k))&&Store.referenceReady===true}
  function fresh(){return lastOwner===identity()&&ready()&&required().every(k=>{const age=Date.now()-Number(Store.moduleMeta[k]?.server_fetched_at||0);return Store.moduleMeta[k]?.from_cache===false&&age>=0&&age<MAX_AGE})}
  async function hydrateCache(){
    if(!Auth.session)return false;
    const who=identity(),kinds=required(),results=await Promise.all(kinds.map(async kind=>{
      try{const cached=await ClientCache.getModule(kind);if(identity()!==who)return false;if(lastOwner===who&&Store.moduleMeta[kind]?.from_cache===false)return Store.isModuleReady(kind);if(!cached)return false;const payload=cached.payload||cached.data||cached;if(!Array.isArray(payload?.rows))return false;Store.applyModule(kind,payload,true);Store.moduleMeta[kind]={...(Store.moduleMeta[kind]||{}),revision:String(cached.revision||payload.revision||''),complete_index:true,from_cache:true,cache_signature:String(cached.integrity?.signature||'')};return true}catch{return false}
    }));
    if(identity()!==who)return false;
    Store.referenceReady=results.every(Boolean);window.dispatchEvent(new CustomEvent('mwg:references-ready'));return Store.referenceReady
  }
  async function apply(pack,{persist=true,owner=identity()}={}){
    if(!owner||identity()!==owner)return false;
    if(!pack||!Array.isArray(pack.accounts)||(Auth.has('template.view')&&!Array.isArray(pack.templates))||pack.complete===false)throw new Error('Daftar akun/template dari server tidak lengkap.');
    const rev=pack.revisions||{},when=pack.generated_at||Utils.isoNow(),fetchedAt=Date.now();
    const accounts=Array.isArray(pack.accounts)?pack.accounts:[],templates=Array.isArray(pack.templates)?pack.templates:[];
    Store.applyModule('accounts',{kind:'accounts',rows:accounts,full:true,complete_index:true,revision:String(rev.accounts||''),generated_at:when},false);
    if(Auth.has('template.view'))Store.applyModule('templates',{kind:'templates',rows:templates,full:true,complete_index:true,revision:String(rev.templates||''),generated_at:when},false);
    required().forEach(kind=>{Store.moduleMeta[kind]={...(Store.moduleMeta[kind]||{}),server_fetched_at:fetchedAt,from_cache:false}});
    Store.referenceReady=true;lastOwner=owner;
    const writes=[];
    if(persist){writes.push(ClientCache.setModule('accounts',{revision:String(rev.accounts||''),generated_at:when,complete_index:true,payload:{kind:'accounts',rows:accounts,full:true,complete_index:true,revision:String(rev.accounts||''),generated_at:when}}));if(Auth.has('template.view'))writes.push(ClientCache.setModule('templates',{revision:String(rev.templates||''),generated_at:when,complete_index:true,payload:{kind:'templates',rows:templates,full:true,complete_index:true,revision:String(rev.templates||''),generated_at:when}}))}
    window.dispatchEvent(new CustomEvent('mwg:references-ready'));await Promise.all(writes);return true
  }
  async function ensure({force=false}={}){
    if(!Auth.session)return false;if(!force&&fresh())return true;if(promise)return promise;
    const who=identity();
    const request=(async()=>{
      if(!ready())await hydrateCache();
      if(identity()!==who)return false;
      if(!navigator.onLine){if(!force&&ready())return true;throw new Error('Tidak ada koneksi untuk memuat daftar akun terbaru.');}
      try{const out=await API.call('getReferencePack',{}, {skipQueue:true,silentSessionExpiry:true});return apply(out,{persist:true,owner:who})}
      catch(err){if(identity()===who&&API.isSessionError(err))Auth.expire();throw err}
    })();
    promise=request;request.finally(()=>{if(promise===request)promise=null}).catch(()=>{});return request
  }
  function reset(){promise=null;lastOwner='';Store.referenceReady=false}
  return {ensure,apply,hydrateCache,ready,reset};
})();

/* ================================================================
   SIMPLE SYNC MANAGER — v1.22.0
   Cache tampil dulu. Server hanya mengirim perubahan dari SYNC_LOG.
   Kalender/Kanban/Reporting adalah view lokal Brief + Tugas.
================================================================ */
const BackgroundSyncManager=(()=>{
  const SECONDARY=['hotIssues','footages','meetings','htmlDocuments'];
  let running=false,currentId='',cursor=0,timer=0,lastError='',lastErrorAt=0,initialHydrated=false,secondaryLoaded=new Set(),secondaryFetchedAt=new Map(),syncScheduled=0,lastInteraction=0,activityBound=false,boostedKind='',secondaryWorker=false;
  const moduleErrors=new Map();
  function bindActivity(){if(activityBound)return;activityBound=true;['pointerdown','keydown','input','wheel','touchstart'].forEach(type=>document.addEventListener(type,()=>{lastInteraction=Date.now()},{passive:true,capture:true}));window.addEventListener('online',()=>{lastError='';lastErrorAt=0;scheduleSync(80);scheduleSecondary(250)});window.addEventListener('offline',renderIndicator)}
  async function waitForIdle(minIdle=500,maxWait=1800){bindActivity();const started=Date.now();while(Date.now()-lastInteraction<minIdle&&Date.now()-started<maxWait)await new Promise(r=>setTimeout(r,100));}
  const state=()=>({running,currentId,cursor,error:lastError,error_at:lastErrorAt,module_errors:Object.fromEntries(moduleErrors),total:2+SECONDARY.length,done:(Store.isModuleReady('briefs')?1:0)+(Store.isModuleReady('tasks')?1:0)+[...secondaryLoaded].length,pending_writes:API.pendingSimpleCrud?.()||0});
  function emit(id,status='done'){window.dispatchEvent(new CustomEvent('mwg:sync-module',{detail:{id,status,state:state()}}));window.dispatchEvent(new CustomEvent('mwg:sync-state',{detail:{id,status,state:state()}}));renderIndicator()}
  function derived(){if(Store.isModuleReady('briefs')&&Store.isModuleReady('tasks'))['calendar','kanban','reporting'].forEach(id=>{Store.markModule(id,{derived:true});emit(id,'done')})}
  async function hydrateKind(kind){try{const c=await ClientCache.getModule(kind);if(!c)return false;const p=c.payload||c.data||c;if(!Array.isArray(p.rows))return false;Store.applyModule(kind,{...p,full:true,complete_index:true},true);Store.moduleMeta[kind]={...(Store.moduleMeta[kind]||{}),revision:String(c.revision||p.revision||''),complete_index:true,from_cache:true};return true}catch{return false}}
  async function hydrateInitialCache(){if(initialHydrated)return true;initialHydrated=true;const meta=await ClientCache.getMeta('sync_v122').catch(()=>null);cursor=Number(meta?.cursor||0)||0;const core=await Promise.all(['briefs','tasks'].map(hydrateKind));if(typeof CalendarModule!=='undefined')await CalendarModule.hydrateCachedDefault?.().catch(()=>false);derived();renderIndicator();return core.some(Boolean)}
  async function persistKind(kind,payload){await Store.persistModule(kind,{...(payload||{}),full:true,complete_index:true}).catch(()=>{});}
  const readOptions={skipQueue:true,jsonpTimeoutMs:9000};
  function validRows(out,label){if(!out||!Array.isArray(out.rows))throw new Error('Respons '+label+' tidak memuat daftar data yang valid.');if(Number(out.sheet_rows||0)>0&&!out.rows.length)throw new Error('Sheet '+label+' berisi baris, tetapi tidak ada data yang terbaca. Periksa header dan ID.');return out}
  async function fullCore(){currentId='briefs';emit('briefs','running');try{
    let out;try{out=await API.call('getCoreIndexV122',{},readOptions);if(!Array.isArray(out?.briefs)||!Array.isArray(out?.tasks)||(Store.briefs.length&&!out.briefs.length)||(Store.tasks.length&&!out.tasks.length))throw new Error('Indeks Brief/Tugas kosong atau tidak valid.')}catch(indexError){
      out=await API.call('getCoreDataSimple',{}, {skipQueue:true});if(!Array.isArray(out?.briefs)||!Array.isArray(out?.tasks))throw indexError;
    }
    Store.applyModule('briefs',{kind:'briefs',rows:out.briefs,full:true,complete_index:true,generated_at:out.generated_at},false);Store.applyModule('tasks',{kind:'tasks',rows:out.tasks,full:true,complete_index:true,generated_at:out.generated_at},false);await Promise.all([persistKind('briefs',{kind:'briefs',rows:Store.briefs,generated_at:out.generated_at}),persistKind('tasks',{kind:'tasks',rows:Store.tasks,generated_at:out.generated_at})]);cursor=Number(out.cursor||0)||cursor;await ClientCache.setMeta('sync_v122',{cursor});derived();emit('briefs','done');emit('tasks','done');return out
  }finally{currentId=''}}
  async function fullCoreKind(kind){if(!['briefs','tasks'].includes(kind))return null;currentId=kind;emit(kind,'running');const out=await API.call('getModuleIndexV122',{kind},readOptions);if(!Array.isArray(out?.rows))throw new Error('Indeks '+kind+' tidak valid.');Store.applyModule(kind,{kind,rows:out.rows||[],full:true,complete_index:true,generated_at:out.generated_at},false);await persistKind(kind,{kind,rows:Store[kind]||[],generated_at:out.generated_at});derived();emit(kind,'done');currentId='';return out}
  async function fullSecondary(kind){
    const permMap={hotIssues:'hotissue.view',footages:'footage.view',meetings:'meeting.view',htmlDocuments:'html.view'};
    if(permMap[kind]&&!Auth.has(permMap[kind]))return false;currentId=kind;emit(kind,'running');
    try{
      let out,indexError=null;
      try{out=kind==='meetings'?await API.call('getMeetingIndexV1306',{},readOptions):await API.call('getModuleIndexV122',{kind},readOptions);if(!Array.isArray(out?.rows))throw new Error('Respons indeks '+kind+' tidak valid.')}catch(e){indexError=e}
      if(indexError||!out.rows.length){
        try{out=validRows(await API.call('getModuleDataSimple',{kind},{skipQueue:true}),kind)}catch(simpleError){
          try{out=validRows(await API.call('getVerifiedModuleIndexV1315',{kind},{skipQueue:true}),kind)}catch(verifiedError){throw new Error('Gagal membaca '+kind+': '+(indexError?.message||simpleError.message)+'; pemeriksaan Sheet: '+verifiedError.message)}
        }
      }
      validRows(out,kind);
      Store.applyModule(kind,{kind,rows:out.rows||[],full:true,complete_index:true,generated_at:out.generated_at,server_count:out.server_count},false);
      Store.moduleMeta[kind]={...(Store.moduleMeta[kind]||{}),from_cache:false,server_fetched_at:Date.now(),server_count:Number(out.server_count??out.rows?.length??0)};
      secondaryFetchedAt.set(kind,Date.now());
      await persistKind(kind,{kind,rows:Store[kind]||[],generated_at:out.generated_at,server_count:Number(out.server_count??out.rows?.length??0)});
      secondaryLoaded.add(kind);moduleErrors.delete(kind);emit(kind,'done');return true
    }catch(e){moduleErrors.set(kind,{message:String(e?.message||e),at:Date.now()});emit(kind,'error');return false}
    finally{currentId=''}
  }
  async function applyChanges(out){const mods=out?.modules||{};for(const [kind,p] of Object.entries(mods)){if(!p)continue;Store.applyModule(kind,{kind,rows:p.rows||[],deleted_ids:p.deleted_ids||[],full:false,complete_index:true,generated_at:out.generated_at},false);if(typeof CalendarModule!=='undefined'&&(kind==='briefs'||kind==='tasks'))CalendarModule.seedChangedRows?.(kind,p.rows||[]);await persistKind(kind,{kind,rows:Store[kind]||[],generated_at:out.generated_at});emit(kind,'done')}const refresh=[...new Set(out?.refresh_modules||[])],coreRefresh=refresh.filter(k=>['briefs','tasks'].includes(k));if(coreRefresh.length===2)await fullCore();else if(coreRefresh.length===1)await fullCoreKind(coreRefresh[0]);for(const kind of refresh){if(coreRefresh.includes(kind))continue;if(kind==='accounts'||kind==='templates'){try{await ReferenceManager.ensure({force:true});emit(kind,'done')}catch{}}else if(SECONDARY.includes(kind))await fullSecondary(kind)}derived()}
  async function syncDelta(){if(!cursor||!Store.isModuleReady('briefs')||!Store.isModuleReady('tasks'))return fullCore();const out=await API.call('getSyncChangesV122',{cursor},readOptions);if(out?.full_required)return fullCore();await applyChanges(out);cursor=Number(out?.cursor||cursor)||cursor;await ClientCache.setMeta('sync_v122',{cursor});Store.lastSyncAt=out?.generated_at||Utils.isoNow();return out}
  function scheduleSecondary(delay=300){if(secondaryWorker||!Auth.session||!navigator.onLine||!boostedKind)return;setTimeout(loadSecondaryBackground,delay)}
  async function loadSecondaryBackground(){
    if(secondaryWorker||!Auth.session||!navigator.onLine)return;
    const kind=boostedKind;if(!kind)return;secondaryWorker=true;boostedKind='';
    try{
      if(!Store.isModuleReady(kind)){
        const cached=await hydrateKind(kind);
        if(cached){secondaryLoaded.add(kind);emit(kind,'done')}
      }
      const last=Number(secondaryFetchedAt.get(kind)||Store.moduleMeta?.[kind]?.server_fetched_at||0);
      if(Date.now()-last>30000)await fullSecondary(kind);
    }finally{
      secondaryWorker=false;currentId='';renderIndicator();
      if(boostedKind)scheduleSecondary(60)
    }
  }
  async function start(){if(running||!Auth.session)return;running=true;lastError='';lastErrorAt=0;bindActivity();renderIndicator();try{await hydrateInitialCache();await syncDelta();lastError='';lastErrorAt=0;setTimeout(()=>{try{CalendarModule.preloadDefault?.()}catch{}},160)}catch(e){lastError=String(e?.message||e);lastErrorAt=Date.now();console.warn('Core sync:',lastError)}finally{running=false;currentId='';renderIndicator();schedulePolling()}}
  function schedulePolling(){clearTimeout(timer);if(!Auth.session)return;timer=setTimeout(async()=>{if(document.hidden||!navigator.onLine){schedulePolling();return}await refreshAll().catch(()=>{})},120000)}
  function scheduleSync(delay=500){clearTimeout(syncScheduled);syncScheduled=setTimeout(()=>{refreshAll().catch(()=>{})},delay)}
  async function refreshAll(){if(running||!Auth.session||!navigator.onLine){renderIndicator();return}running=true;renderIndicator();try{await Promise.all([syncDelta(),ReferenceManager.ensure()]);lastError='';lastErrorAt=0}catch(e){lastError=String(e?.message||e);lastErrorAt=Date.now()}finally{running=false;currentId='';renderIndicator();schedulePolling()}}
  async function refreshCore(){return refreshAll()}
  async function refreshModule(kind,{force=false}={}){
    if(!kind||!SECONDARY.includes(kind))return false;
    if(!Auth.session||!navigator.onLine)throw new Error('Tidak ada koneksi untuk memuat data terbaru.');
    if(force)secondaryFetchedAt.delete(kind);
    if(!Store.isModuleReady(kind)){const cached=await hydrateKind(kind);if(cached){secondaryLoaded.add(kind);emit(kind,'done')}}
    return fullSecondary(kind)
  }
  function routeReady(){return true}
  function waitingHtml(){return ''}
  function boostRoute(route){const map={hotissues:'hotIssues',footages:'footages',meetings:'meetings',htmlfiles:'htmlDocuments'},kind=map[route];if(!kind)return;const last=Number(secondaryFetchedAt.get(kind)||Store.moduleMeta?.[kind]?.server_fetched_at||0),fromCache=Store.moduleMeta?.[kind]?.from_cache===true;if(Store.isModuleReady(kind)&&!fromCache&&Date.now()-last<30000)return;boostedKind=kind;if(!running)scheduleSecondary(0)}
  function boost(){ }
  function renderIndicator(){const el=Utils.q('#globalSyncIndicator');if(!el)return;const pending=Number(API.pendingSimpleCrud?.()||0);let label='Data siap',short='✓',cls='ok';if(!navigator.onLine){label='Offline • memakai data cache';short='◌';cls='warn'}else if(running){label=currentId?`Sinkron ${currentId}`:'Memeriksa perubahan';short='↻';cls='syncing'}else if(lastError){label='Sinkronisasi gagal • coba lagi';short='!';cls='warn'}if(cls==='ok'&&pending){label=`Menyimpan ${pending} perubahan`;short='↻';cls='syncing'}else if(cls==='ok'&&moduleErrors.size){label=`Gagal membaca ${moduleErrors.size} modul • coba lagi`;short='!';cls='warn'}el.className='sync-indicator '+cls;el.innerHTML=`<span class="sync-dot"></span><span class="sync-label">${Utils.esc(label)}</span><span class="sync-short">${short}</span>`;el.title=lastError?`${label}\n${lastError}`:label}
  function retryErrors(){lastError='';lastErrorAt=0;moduleErrors.clear();scheduleSync(50);scheduleSecondary(100)}
  function reset(){clearTimeout(timer);clearTimeout(syncScheduled);running=false;currentId='';cursor=0;lastError='';lastErrorAt=0;initialHydrated=false;secondaryLoaded=new Set();secondaryFetchedAt=new Map();moduleErrors.clear();boostedKind='';secondaryWorker=false;renderIndicator()}
  return {start,hydrateInitialCache,boost,boostRoute,routeReady,waitingHtml,state,renderIndicator,retryErrors,refreshAll,refreshCore,refreshModule,reset,scheduleSync};
})();

/* ================================================================
   AUTOSAVE / CONFLICT / OFFLINE / ERROR MODULES
================================================================ */
const FormDraft = (() => {
  const PREFIX='mwg_form_draft_v160_';
  const userKey=()=>Auth.session?.user?.id||Auth.session?.user?.username||'guest';
  const key=(entity,id)=>`${PREFIX}${userKey()}_${entity}_${id||'new'}`;
  function capture(form,extra){
    const counters={},fields=[];
    [...form.elements].forEach(el=>{if(!el.name||['button','submit','file'].includes(el.type))return;const i=counters[el.name]||0;counters[el.name]=i+1;fields.push({name:el.name,index:i,type:el.type,value:el.value,checked:!!el.checked})});
    return {saved_at:Date.now(),fields,extra:extra?extra():null};
  }
  function restore(form,data,before){
    if(before)before(data.extra||null);
    (data.fields||[]).forEach(item=>{const els=[...form.elements].filter(x=>x.name===item.name),el=els[item.index||0];if(!el)return;if(['checkbox','radio'].includes(item.type))el.checked=!!item.checked;else el.value=item.value??''});
    form.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function attach(form,{entity,recordId,captureExtra,restoreExtra}){
    const draftKey=key(entity,recordId),raw=localStorage.getItem(draftKey);let timer=null;
    const bar=document.createElement('div');bar.className='draft-bar';
    const saved=raw?Utils.parseJSON(raw,null):null;
    bar.innerHTML=saved?`<div><strong>Draft lokal ditemukan</strong><span>Disimpan ${Utils.formatDateTime(new Date(saved.saved_at).toISOString())}</span><div class="draft-save-note" data-draft-status>Autosave aktif</div></div><div class="actions"><button type="button" class="btn btn-sm btn-primary" data-draft-restore>Lanjutkan</button><button type="button" class="btn btn-sm" data-draft-discard>Buang</button></div>`:`<div><strong>Autosave aktif</strong><span>Isian disimpan sementara di perangkat.</span><div class="draft-save-note" data-draft-status>Belum ada perubahan</div></div>`;
    form.prepend(bar);
    const status=bar.querySelector('[data-draft-status]');
    const save=()=>{try{localStorage.setItem(draftKey,JSON.stringify(capture(form,captureExtra)));if(status)status.textContent='Draft tersimpan • '+new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}catch(e){}};
    const schedule=()=>{clearTimeout(timer);timer=setTimeout(save,700)};
    form.addEventListener('input',schedule);form.addEventListener('change',schedule);
    bar.querySelector('[data-draft-restore]')?.addEventListener('click',()=>{restore(form,saved,restoreExtra);Utils.toast('Draft lokal dipulihkan','success');bar.querySelector('.actions')?.remove()});
    bar.querySelector('[data-draft-discard]')?.addEventListener('click',()=>{localStorage.removeItem(draftKey);bar.remove();Utils.toast('Draft lokal dibuang')});
    return {clear(){clearTimeout(timer);localStorage.removeItem(draftKey)},save,draftKey};
  }
  return {attach};
})();

const EditConflict = (() => {
  function isConflict(error){return /^EDIT_CONFLICT\|/.test(String(error?.message||''))}
  function handle(error,route){
    if(!isConflict(error))return false;
    const parts=String(error.message).split('|'),msg=parts[1]||'Data telah diubah pengguna lain.';
    Utils.toast(msg+' Muat ulang sebelum menyimpan.','error');
    if(confirm(msg+'\n\nMuat ulang data terbaru sekarang?')){Utils.closeModal();App.reload(route,true)}
    return true;
  }
  return {isConflict,handle};
})();

const OfflineQueue = (() => {
  const disabledMessage='Mode Realtime Write-Behind aktif. Penyimpanan offline dinonaktifkan; draft form tetap tersimpan di perangkat.';
  const canQueue=()=>false;
  async function enqueue(){throw new Error(disabledMessage)}
  async function process(){}
  function render(){document.querySelector('#syncIndicator')?.remove()}
  function init(){render()}
  return {canQueue,enqueue,process,init,count:()=>0,render};
})();

const ErrorReporter = (() => {
  const KEY='MWG_ERROR_DEDUP_V1222',TTL=10*60*1000,MAX=80;
  let sending=false,initialized=false,lastSentAt=0;
  function messageOf(error){return String(error?.message||error||'Unknown error').trim()||'Unknown error'}
  function shouldIgnore(error,context={}){
    const msg=messageOf(error),file=String(context.file||'');
    // JSONP/cross-origin dan ekstensi browser sering hanya memunculkan "Script error."
    // tanpa stack/filename yang dapat ditindaklanjuti. Error API sebenarnya sudah ditangani API.call/jsonpCall.
    if(/^script error\.?$/i.test(msg))return true;
    if(/^(chrome|moz|safari-web)-extension:/i.test(file))return true;
    return false;
  }
  function fingerprint(source,error,context={}){return [source,location.hash.slice(1),messageOf(error),context.file||'',context.line||'',context.column||''].join('|').slice(0,1200)}
  function seenRecently(key){
    const now=Date.now();let rows=[];try{rows=JSON.parse(sessionStorage.getItem(KEY)||'[]');if(!Array.isArray(rows))rows=[]}catch{rows=[]}
    rows=rows.filter(x=>x&&now-Number(x.t||0)<TTL);if(rows.some(x=>x.k===key)){try{sessionStorage.setItem(KEY,JSON.stringify(rows.slice(-MAX)))}catch{}return true}
    rows.push({k:key,t:now});try{sessionStorage.setItem(KEY,JSON.stringify(rows.slice(-MAX)))}catch{}return false
  }
  async function send(source,error,context={}){
    if(!Auth.session||!navigator.onLine||API.isDemo()||shouldIgnore(error,context))return;
    const fp=fingerprint(source,error,context);if(seenRecently(fp)||sending||Date.now()-lastSentAt<3000)return;
    sending=true;lastSentAt=Date.now();try{await API.call('logClientError',{source,action:context.action||'',page:location.hash.slice(1),message:messageOf(error),stack:String(error?.stack||''),context},{skipQueue:true})}catch{}finally{sending=false}
  }
  function init(){if(initialized)return;initialized=true;window.addEventListener('error',e=>send('window.error',e.error||e.message,{file:e.filename||'',line:e.lineno||0,column:e.colno||0}));window.addEventListener('unhandledrejection',e=>send('unhandledrejection',e.reason||'Promise rejected'))}
  return {send,init};
})();

const SystemHealthModule = (() => {
  let health=null,errors={rows:[],active:0,total:0};
  function page(){return `<div class="section-row"><div class="section-title"><h3>Kesehatan Sistem</h3><p>Pemeriksaan cepat integritas, error aktif, cache, dan koneksi sistem.</p></div><div class="actions"><button class="btn" id="repairSystemCache">Perbaiki Cache</button><button class="btn btn-primary" id="refreshSystemHealth">Periksa Sistem</button></div></div><div id="systemHealthBody"><div class="card card-pad"><div class="skeleton" style="height:240px"></div></div></div>`}
  async function init(){Utils.q('#refreshSystemHealth').onclick=()=>load(true);Utils.q('#repairSystemCache').onclick=repair;await load(false)}
  function loginExpired(box,version='-'){
    if(box)box.innerHTML=`<div class="card card-pad"><div class="health-grid">${metric('Status API','Terhubung',`GS v${Utils.esc(version||'-')}`,'health-ok')}${metric('Sesi Login','Berakhir','Login ulang diperlukan','health-warn')}</div><div class="card empty" style="margin-top:18px"><div class="empty-icon">🔐</div><strong>Koneksi Google Apps Script normal</strong><p>Sesi login CMS telah berakhir.</p><button class="btn btn-primary" id="healthLoginAgain" type="button">Login Ulang</button></div></div>`;
    const btn=Utils.q('#healthLoginAgain');if(btn)btn.onclick=()=>Auth.expire('Sesi berakhir. Silakan login kembali.')
  }
  async function load(force=false){
    const box=Utils.q('#systemHealthBody');if(box)box.innerHTML='<div class="card card-pad"><div class="skeleton" style="height:240px"></div></div>';
    const started=performance.now();
    try{
      health=await API.call('healthCheck',{limit:30,active_hours:24,refresh_errors:!!force},{silentSessionExpiry:true,skipQueue:true});
      health.client_roundtrip_ms=Math.round(performance.now()-started);
      health.client_transport=API.getLastTransport?.('healthCheck')?.type||'';
      errors=health?.error_log||{rows:[],active:Number(health?.unresolved_errors||0)};render()
    }catch(e){
      if(API.isSessionError(e)){let version='-';try{version=(await API.probeHealth())?.version||'-'}catch{}loginExpired(box,version);return}
      try{const publicHealth=await API.probeHealth();if(box)box.innerHTML=`<div class="card empty"><div class="empty-icon">⚠️</div><strong>API terhubung, pemeriksaan internal gagal</strong><p>${Utils.esc(e.message||e)}</p><div class="cell-sub" style="margin-top:8px">Deployment GS v${Utils.esc(publicHealth?.version||'-')} dapat dihubungi.</div></div>`}
      catch(publicErr){if(box)box.innerHTML=`<div class="card empty"><div class="empty-icon">⚠️</div><strong>Google Apps Script tidak dapat dihubungi</strong><p>${Utils.esc(publicErr.message||publicErr)}</p><div class="cell-sub" style="margin-top:8px">Periksa config.json, URL /exec, deployment, dan koneksi internet.</div></div>`}
    }
  }
  function metric(label,value,note,cls=''){return `<div class="health-metric"><span>${label}</span><strong class="${cls}">${Utils.esc(value)}</strong><span>${note||''}</span></div>`}
  function speedInfo(ms){ms=Number(ms)||0;if(ms<2000)return {label:'Cepat',cls:'health-ok'};if(ms<=4000)return {label:'Normal',cls:'health-warn'};return {label:'Lambat',cls:'health-error'}}
  function categoryLabel(v){return ({SYSTEM:'Sistem',UNKNOWN:'Perlu dicek',VALIDATION:'Validasi',SESSION:'Sesi',PERMISSION:'Akses',NOISE:'Noise'})[String(v||'').toUpperCase()]||String(v||'Error')}
  function errorRow(e){const cat=categoryLabel(e.category),sev=String(e.severity||'warning').toLowerCase();return `<div class="error-row"><strong>${Utils.esc(e.source||e.action||'Aplikasi')} <span class="badge ${sev==='critical'?'badge-red':sev==='info'?'badge-blue':'badge-orange'}">${Utils.esc(cat)}</span></strong><span class="cell-sub">${Utils.formatDateTime(e.created_at)} • ${Utils.esc(e.user||'-')} • ${Utils.esc(e.page||'-')}</span><code>${Utils.esc(e.message||'')}</code></div>`}
  function render(){
    const box=Utils.q('#systemHealthBody');if(!box)return;
    const i=health.integrity||{},problems=Object.values(i).reduce((s,v)=>s+(Number(v)||0),0),missing=(health.missing_sheets||[]).length;
    const active=Number(errors.active??errors.system_24h??0),filtered=(Number(errors.validation_24h)||0)+(Number(errors.session_24h)||0)+(Number(errors.permission_24h)||0)+(Number(errors.noise_24h)||0),totalMs=Number(health.client_roundtrip_ms||health.latency_ms||0),serverMs=Number(health.latency_ms||0),transportMs=Math.max(0,totalMs-serverMs),speed=speedInfo(totalMs),cacheHit=!!health.performance?.cache_hit,transport=String(health.client_transport||'').toUpperCase();
    const transportNote=transport?` • ${transport}`:(transportMs>3000?` • transport ${transportMs} ms`:'');
    box.innerHTML=`<div class="health-grid">${metric('Status API',`${health.status||'OK'} • ${speed.label}`,`GS v${health.version||'-'} • server ${serverMs} ms${transportNote} • total ${totalMs} ms${cacheHit?' • cache server':''}`,speed.cls)}${metric('Data inti',Utils.num(health.core_rows||health.total_rows||0),`${health.sheet_count||0} sheet aktif${missing?` • ${missing} kurang`:''}`)}${metric('Masalah relasi',Utils.num(problems),problems?'Perlu diperiksa':'Data konsisten',problems?'health-error':'health-ok')}${metric('Error sistem 24 jam',Utils.num(active),filtered?`${Utils.num(filtered)} log sesi/validasi/akses disaring`:'Tidak ada error sistem aktif',active?'health-warn':'health-ok')}</div>
      <div class="grid grid-2" style="margin-top:18px">
        <div class="card card-pad"><div class="section-row"><div class="section-title"><h3>Integritas Data</h3><p>Pemeriksaan relasi inti dari cache server; detail hanya dimuat saat diminta.</p></div>${i.tasks_without_brief?`<button class="btn btn-sm" id="showBrokenBriefRelations">Lihat ${Utils.num(i.tasks_without_brief)}</button>`:''}</div><div class="table-wrap" style="margin-top:14px"><table class="system-table"><tbody>
          <tr><td>Tugas tanpa/ID akun tidak valid</td><td><strong>${Utils.num(i.tasks_without_account||0)}</strong></td></tr>
          <tr><td>Relasi Tugas → Brief tidak ditemukan</td><td><strong>${Utils.num(i.tasks_without_brief||0)}</strong></td></tr>
          <tr><td>Brief dengan akun tidak valid</td><td><strong>${Utils.num(i.briefs_invalid_accounts||0)}</strong></td></tr>
          <tr><td>ID akun duplikat</td><td><strong>${Utils.num(i.duplicate_account_ids||0)}</strong></td></tr>
          <tr><td>Username duplikat</td><td><strong>${Utils.num(i.duplicate_usernames||0)}</strong></td></tr>
        </tbody></table></div>${i.tasks_without_brief?'<div class="file-note" style="margin-top:10px">Hanya Tugas yang memiliki brief_id tetapi Brief tersebut tidak ditemukan. Tugas mandiri tanpa brief_id tetap dianggap valid.</div>':''}</div>
        <div class="card card-pad"><div class="section-row"><div class="section-title"><h3>Error Sistem Terbaru</h3><p>${Utils.num(active)} aktif dalam ${Utils.num(errors.active_hours||24)} jam. Validasi, sesi login, izin, dan noise tidak dihitung sebagai error sistem.${errors.scan_truncated?' Hitungan diberi batas aman pada log terbaru.':''}</p></div><button class="btn btn-sm btn-danger" id="clearErrorLogs">Bersihkan Riwayat</button></div><div>${(errors.rows||[]).map(errorRow).join('')||'<p class="cell-sub">Tidak ada error sistem aktif pada periode ini.</p>'}</div>${filtered?`<div class="file-note" style="margin-top:10px">Disaring: ${Utils.num(errors.validation_24h||0)} validasi • ${Utils.num(errors.session_24h||0)} sesi • ${Utils.num(errors.permission_24h||0)} akses • ${Utils.num(errors.noise_24h||0)} noise. Riwayat lama: ±${Utils.num(errors.historical||0)}.</div>`:''}</div>
      </div>`;
    const clear=Utils.q('#clearErrorLogs');if(clear)clear.onclick=clearErrors;
    const rel=Utils.q('#showBrokenBriefRelations');if(rel)rel.onclick=showRelations
  }
  async function showRelations(){
    Utils.modal('Relasi Tugas → Brief Putus','<div class="skeleton" style="height:220px"></div>','<button class="btn" data-close-modal>Tutup</button>','wide');
    try{
      const data=await API.call('healthRelationIssues',{type:'tasks_without_brief',limit:200},{skipQueue:true});
      const rows=data.rows||[];const body=`<div class="file-note" style="margin-bottom:12px">${Utils.num(data.total||rows.length)} Tugas memiliki brief_id yang tidak ditemukan. Data tidak dihapus otomatis.</div><div class="table-wrap"><table><thead><tr><th>ID Tugas</th><th>Judul</th><th>Brief ID hilang</th><th>Petugas</th><th>Status</th></tr></thead><tbody>${rows.map(r=>`<tr><td><code>${Utils.esc(r.id||'')}</code></td><td>${Utils.esc(r.judul_tugas||'-')}</td><td><code>${Utils.esc(r.brief_id||'')}</code></td><td>${Utils.esc(r.petugas||'-')}</td><td>${Utils.statusBadge(r.status||'-')}</td></tr>`).join('')}</tbody></table></div>${data.total>rows.length?`<div class="file-note" style="margin-top:10px">Menampilkan ${Utils.num(rows.length)} dari ${Utils.num(data.total)} data.</div>`:''}`;
      const modalBody=Utils.q('.modal-body');if(modalBody)modalBody.innerHTML=body
    }catch(e){const modalBody=Utils.q('.modal-body');if(modalBody)modalBody.innerHTML=`<div class="login-note">${Utils.esc(e.message||e)}</div>`}
  }
  async function repair(){if(!confirm('Bersihkan cache server dan sinkronkan ulang data inti?'))return;try{await API.call('repairSystemCache');Utils.toast('Cache sistem diperbaiki','success');BackgroundSyncManager.scheduleSync?.(80);await load(true)}catch(e){Utils.toast(e.message,'error')}}
  async function clearErrors(){if(!confirm('Bersihkan riwayat Error Log? Data bisnis tidak ikut dihapus.'))return;try{await API.call('clearErrorLogs');Utils.toast('Riwayat Error Log dibersihkan','success');await load(true)}catch(e){Utils.toast(e.message,'error')}}
  return {page,init};
})();

function stampLocalStatusAudit(record,beforeValue,afterValue){
  if(!record||String(beforeValue??'')===String(afterValue??''))return record;
  record.status_updated_by=String(Auth.session?.user?.nama||'');
  record.status_updated_by_id=String(Auth.session?.user?.id||'');
  record.status_updated_at=Utils.isoNow();
  return record;
}
function statusAuditHtml(record,compact=false){
  const who=String(record?.status_updated_by||'').trim(),at=String(record?.status_updated_at||'').trim();
  if(!who&&!at)return '';
  const time=at?Utils.formatDateTime(at):'';
  return `<div class="status-audit ${compact?'compact':''}" title="Perubahan status terakhir">↻ <strong>${Utils.esc(who||'Pengguna')}</strong>${time?` • ${Utils.esc(time)}`:''}</div>`;
}

/* ================================================================
   CHART / DASHBOARD MODULE
================================================================ */
const Dashboard = (() => {
  let selectedMonth='';
  const statusTheme={
    Draft:{color:'#64748b',soft:'#f1f5f9',icon:'📝'},Planning:{color:'#2563eb',soft:'#dbeafe',icon:'🗓️'},Produksi:{color:'#ea580c',soft:'#ffedd5',icon:'⚙️'},Review:{color:'#7c3aed',soft:'#f3e8ff',icon:'👀'},Publish:{color:'#16a34a',soft:'#dcfce7',icon:'🚀'},Insight:{color:'#0891b2',soft:'#cffafe',icon:'📈'}
  };
  function countBy(arr,key){return arr.reduce((o,x)=>{const k=typeof key==='function'?key(x):x[key]||'Tidak ada';o[k]=(o[k]||0)+1;return o},{})}
  function monthKey(v){const key=Utils.toDateKey(v);return key?key.slice(0,7):''}
  function monthLabel(key){if(!key)return 'Semua Data';const d=new Date(key+'-01T00:00:00');return d.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}
  const samePerson=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase();
  const personalDashboard=()=>!Auth.has('task.view_all');
  function baseTasks(){const rows=!personalDashboard()?(Store.tasks||[]):Array.isArray(Store.myTasks)?Store.myTasks:(Store.tasks||[]).filter(t=>(t.petugas_id&&String(t.petugas_id)===String(Auth.session?.user?.id))||(!t.petugas_id&&samePerson(t.petugas,Auth.session?.user?.nama)));return rows.filter(t=>!t.archived)}
  function baseBriefs(){const rows=!personalDashboard()?(Store.briefs||[]):Array.isArray(Store.myBriefs)?Store.myBriefs:(Store.briefs||[]);return rows.filter(b=>!b.archived)}
  function availableMonths(){const briefs=baseBriefs(),tasks=baseTasks();return [...new Set([...briefs.map(b=>monthKey(b.tanggal)),...tasks.filter(t=>!t.brief_id).map(t=>monthKey(t.deadline))].filter(Boolean))].sort().reverse()}
  function scopedBriefs(){const rows=baseBriefs();return selectedMonth?rows.filter(b=>monthKey(b.tanggal)===selectedMonth):rows}
  function scopedTasks(briefs=scopedBriefs()){const rows=baseTasks();if(!selectedMonth)return rows;const ids=new Set(briefs.map(b=>String(b.id)));return rows.filter(t=>ids.has(String(t.brief_id||''))||(!t.brief_id&&monthKey(t.deadline)===selectedMonth))}
  function setupCanvas(canvas){const rect=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1,w=Math.max(300,rect.width),h=230;canvas.width=w*dpr;canvas.height=h*dpr;const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);return {ctx,w,h}}
  function colors(n){const c=['#db2777','#f472b6','#7c3aed','#f59e0b','#ef4444','#0891b2','#475569','#84cc16','#ec4899'];return Array.from({length:n},(_,i)=>c[i%c.length])}
  function donut(id,data){const canvas=Utils.q('#'+id);if(!canvas)return;const {ctx,w,h}=setupCanvas(canvas),entries=Object.entries(data),actual=entries.reduce((s,[,v])=>s+v,0),total=actual||1,cs=colors(entries.length);let start=-Math.PI/2;const cx=w*.33,cy=h*.48,r=68;ctx.clearRect(0,0,w,h);entries.forEach(([k,v],i)=>{const a=v/total*Math.PI*2;ctx.beginPath();ctx.arc(cx,cy,r,start,start+a);ctx.arc(cx,cy,r*.56,start+a,start,true);ctx.closePath();ctx.fillStyle=cs[i];ctx.fill();start+=a});ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--text')||'#4a1028';ctx.font='800 22px system-ui';ctx.textAlign='center';ctx.fillText(actual,cx,cy+5);ctx.font='11px system-ui';ctx.fillStyle='#64748b';ctx.fillText('Total',cx,cy+23);ctx.textAlign='left';entries.slice(0,6).forEach(([k,v],i)=>{const y=28+i*29;ctx.fillStyle=cs[i];ctx.fillRect(w*.62,y,9,9);ctx.fillStyle='#64748b';ctx.font='11px system-ui';ctx.fillText(k.slice(0,18),w*.62+15,y+9);ctx.fillText(`${actual?Math.round(v/actual*100):0}%`,w-38,y+9)})}
  function bars(id,data){const canvas=Utils.q('#'+id);if(!canvas)return;const {ctx,w,h}=setupCanvas(canvas),entries=Object.entries(data).slice(0,8),max=Math.max(1,...entries.map(x=>x[1]));ctx.clearRect(0,0,w,h);const left=42,bottom=35,top=15,usable=h-bottom-top;ctx.strokeStyle='#e2e8f0';for(let i=0;i<5;i++){const y=top+usable*i/4;ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(w-12,y);ctx.stroke()}if(!entries.length){ctx.textAlign='center';ctx.fillStyle='#64748b';ctx.font='12px system-ui';ctx.fillText('Belum ada data',w/2,h/2);return}const bw=(w-left-20)/entries.length*.58,cs=colors(entries.length);entries.forEach(([k,v],i)=>{const x=left+(i+.25)*(w-left-20)/entries.length,bh=v/max*usable,y=top+usable-bh;ctx.fillStyle=cs[i];ctx.beginPath();ctx.roundRect(x,y,bw,bh,6);ctx.fill();ctx.save();ctx.translate(x+bw/2,h-10);ctx.rotate(-.32);ctx.textAlign='right';ctx.fillStyle='#64748b';ctx.font='9px system-ui';ctx.fillText(k.slice(0,14),0,0);ctx.restore();ctx.textAlign='center';ctx.fillStyle='#64748b';ctx.font='10px system-ui';ctx.fillText(v,x+bw/2,y-5)})}
  function weekly(briefs){const d={};briefs.forEach(b=>{const key=Utils.toDateKey(b.tanggal);if(!key)return;const dt=new Date(key+'T00:00:00'),label=selectedMonth?dt.toLocaleDateString('id-ID',{day:'2-digit'}):dt.toLocaleDateString('id-ID',{month:'short',day:'2-digit'});d[label]=(d[label]||0)+1});bars('chartWeekly',d)}
  function renderCharts(){const briefs=scopedBriefs(),tasks=scopedTasks(briefs),personal=personalDashboard(),jobs=[()=>donut('chartPillar',countBy(briefs,'konten_pilar')),()=>donut('chartType',countBy(briefs,'kategori_konten')),()=>donut('chartStatus',countBy(personal?tasks:briefs,'status')),()=>bars('chartStaff',countBy(tasks,personal?'jobdesk':'petugas')),()=>weekly(briefs)];let i=0;const next=()=>{if(i>=jobs.length)return;requestAnimationFrame(()=>{try{jobs[i++]()}catch(e){console.warn('Grafik gagal:',e.message)}setTimeout(next,20)})};next()}
  function kpi(icon,label,value,note,color,soft){return `<div class="card kpi" style="--kpi:${color};--kpi-soft:${soft}"><div class="kpi-top"><span class="kpi-label">${label}</span><span class="kpi-icon">${icon}</span></div><div class="kpi-value">${Utils.num(value)}</div><div class="kpi-note">${note}</div></div>`}
  function chartCard(t,p,id){return `<div class="card chart-card"><h4>${t}</h4><p>${p}</p><canvas id="${id}"></canvas></div>`}
  function statusCards(briefs){const total=briefs.length;return `<div class="dashboard-status-grid">${Config.briefStatuses.map(status=>{const count=briefs.filter(b=>String(b.status||'Draft')===status).length,theme=statusTheme[status]||statusTheme.Draft,pct=total?Math.round(count/total*100):0;return `<div class="dashboard-status-card" style="--status-color:${theme.color};--status-soft:${theme.soft}"><div class="dashboard-status-top"><span class="dashboard-status-label">${theme.icon} ${Utils.esc(status)}</span><span class="dashboard-status-dot"></span></div><div class="dashboard-status-value">${Utils.num(count)}</div><div class="dashboard-status-note">${pct}% dari ${Utils.num(total)} brief</div></div>`}).join('')}</div>`}
  function taskStatusCards(tasks){const total=tasks.length,themes={'Belum mulai':{color:'#64748b',soft:'#f1f5f9',icon:'⏳'},Proses:{color:'#ea580c',soft:'#ffedd5',icon:'🔧'},Review:{color:'#2563eb',soft:'#dbeafe',icon:'👀'},Revisi:{color:'#e11d48',soft:'#ffe4e6',icon:'🔁'},Selesai:{color:'#16a34a',soft:'#dcfce7',icon:'✅'}};return `<div class="dashboard-status-grid">${Config.taskStatuses.map(status=>{const count=tasks.filter(t=>String(t.status||'Belum mulai')===status).length,theme=themes[status]||themes['Belum mulai'],pct=total?Math.round(count/total*100):0;return `<div class="dashboard-status-card" style="--status-color:${theme.color};--status-soft:${theme.soft}"><div class="dashboard-status-top"><span class="dashboard-status-label">${theme.icon} ${Utils.esc(status)}</span><span class="dashboard-status-dot"></span></div><div class="dashboard-status-value">${Utils.num(count)}</div><div class="dashboard-status-note">${pct}% dari ${Utils.num(total)} tugas</div></div>`}).join('')}</div>`}
  function workloadSection(tasks){const groups={};tasks.forEach(t=>{const key=t.petugas_id||t.petugas||'Tanpa PIC',g=groups[key]||(groups[key]={name:t.petugas||'Tanpa PIC',all:0,active:0,done:0,overdue:0,due7:0});g.all++;if(t.status==='Selesai')g.done++;else{g.active++;const d=Utils.toDateKey(t.deadline);if(d&&d<Utils.today())g.overdue++;const diff=d?Math.round((new Date(d+'T00:00:00')-new Date(Utils.today()+'T00:00:00'))/86400000):999;if(diff>=0&&diff<=7)g.due7++}});const rows=Object.values(groups).sort((a,b)=>b.overdue-a.overdue||b.active-a.active).slice(0,12);return `<div class="card card-pad"><div class="section-title"><h3>Beban Kerja Tim</h3><p>Tugas aktif, terlambat, dan tingkat penyelesaian per petugas.</p></div><div class="workload-list">${rows.map(g=>{const pct=g.all?Math.round(g.done/g.all*100):0;return `<div class="workload-row"><div class="workload-name"><strong>${Utils.esc(g.name)}</strong><span>${g.active} aktif • ${g.overdue} terlambat • ${g.due7} deadline 7 hari</span></div><div class="progress"><span style="width:${Math.min(100,pct)}%"></span></div><div class="workload-number">${pct}% selesai</div></div>`}).join('')||'<p class="cell-sub">Belum ada data tugas.</p>'}</div></div>`}
  function deadlineSection(tasks){const today=Utils.today(),rows=tasks.filter(t=>t.status!=='Selesai').map(t=>({...t,_date:Utils.toDateKey(t.deadline)})).filter(t=>t._date).sort((a,b)=>a._date.localeCompare(b._date)).slice(0,8);return `<div class="card card-pad"><div class="section-title"><h3>Prioritas Deadline</h3><p>Tugas paling mendesak untuk ditindaklanjuti.</p></div><div style="margin-top:14px">${rows.map(t=>{const cls=t._date<today?'badge-red':t._date===today?'badge-orange':'badge-blue',label=t._date<today?'Terlambat':t._date===today?'Hari ini':Utils.formatDate(t.deadline);return `<div style="padding:11px 0;border-bottom:1px solid var(--line)"><div class="cell-title">${Utils.esc(t.judul_tugas||t.jobdesk||'Tugas')}</div><div class="cell-sub">${Utils.esc(t.petugas||'-')} • <span class="badge ${cls}">${label}</span></div></div>`}).join('')||'<div class="empty" style="padding:24px">Tidak ada deadline aktif.</div>'}</div></div>`}
  function recentBriefs(briefs){const rows=briefs.slice().sort((a,b)=>String(b.updated_at||b.created_at||b.tanggal||'').localeCompare(String(a.updated_at||a.created_at||a.tanggal||''))).slice(0,8);return `<div class="card card-pad"><div class="section-row"><div class="section-title"><h3>Brief Terbaru</h3><p>Perubahan dan rencana konten terbaru.</p></div><button class="btn btn-sm" data-route="briefs">Lihat Brief</button></div><div>${rows.map(b=>`<div style="padding:11px 0;border-bottom:1px solid var(--line)"><div class="cell-title">${Utils.esc(b.judul||'Tanpa judul')}</div><div class="cell-sub">${Utils.formatDate(b.tanggal)} • ${Utils.statusBadge(b.status||'Draft')} • ${Utils.esc((b.petugas||[]).join(', ')||'Belum ada PIC')}</div></div>`).join('')||'<div class="empty" style="padding:24px">Belum ada Brief.</div>'}</div></div>`}
  function hotIssueSection(){
    const loaded=Store.isModuleReady?.('hotIssues'),server=Store.dashboardSummary?.hotIssues||{};
    const rows=loaded?(Store.hotIssues||[]).slice().sort((a,b)=>String(b.tanggal||b.updated_at||'').localeCompare(String(a.tanggal||a.updated_at||''))):(server.rows||[]);
    const critical=loaded?rows.filter(x=>['Kritis','Tinggi'].includes(String(x.urgensi||''))).length:Number(server.critical||0),negative=loaded?rows.filter(x=>String(x.sentimen||'').toLowerCase()==='negatif').length:Number(server.negative||0),total=loaded?rows.length:Number(server.total||0);
    return `<div class="card card-pad"><div class="section-row"><div class="section-title"><h3>Hot Issue</h3><p>Isu terbaru yang perlu perhatian tim.${!loaded&&server.generated_at?' • ringkasan server':''}</p></div><span class="badge ${critical?'badge-red':'badge-gray'}">${critical} prioritas tinggi</span></div><div class="dashboard-status-grid" style="margin:12px 0"><div class="dashboard-status-card"><div class="dashboard-status-label">Total Isu</div><div class="dashboard-status-value">${Utils.num(total)}</div></div><div class="dashboard-status-card"><div class="dashboard-status-label">Sentimen Negatif</div><div class="dashboard-status-value">${Utils.num(negative)}</div></div></div><div>${rows.slice(0,5).map(h=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="cell-title">${Utils.esc(h.judul||'Tanpa judul')}</div><div class="cell-sub">${Utils.formatDate(h.tanggal)} • ${Utils.esc(h.urgensi||'Belum dianalisis')} • ${Utils.esc(h.status||'Belum ditindaklanjuti')}</div></div>`).join('')||'<div class="empty" style="padding:24px">Hot Issue sedang disinkronkan.</div>'}</div></div>`}
  function page(){const briefs=scopedBriefs(),tasks=scopedTasks(briefs),personal=personalDashboard(),owner=Auth.session?.user?.nama||'Pengguna',ds=Store.dashboardSummary||{},serverAll=!selectedMonth&&Store.isModuleReady?.('dashboard'),briefTotal=serverAll&&Number.isFinite(Number(ds.brief_total))?Number(ds.brief_total):briefs.length,publish=serverAll&&Number.isFinite(Number(ds.brief_published))?Number(ds.brief_published):briefs.filter(b=>['Publish','Insight'].includes(b.status)).length,produksi=serverAll&&Number.isFinite(Number(ds.brief_in_process))?Number(ds.brief_in_process):briefs.filter(b=>['Planning','Produksi','Review'].includes(b.status)).length,done=serverAll&&Number.isFinite(Number(ds.task_done))?Number(ds.task_done):tasks.filter(t=>t.status==='Selesai').length,active=serverAll&&Number.isFinite(Number(ds.task_active))?Number(ds.task_active):tasks.filter(t=>t.status!=='Selesai').length,overdue=serverAll&&Number.isFinite(Number(ds.task_overdue))?Number(ds.task_overdue):tasks.filter(t=>t.status!=='Selesai'&&Utils.toDateKey(t.deadline)&&Utils.toDateKey(t.deadline)<Utils.today()).length,due=serverAll&&Number.isFinite(Number(ds.task_due_today))?Number(ds.task_due_today):tasks.filter(t=>Utils.sameDate(t.deadline,Utils.today())&&t.status!=='Selesai').length,months=availableMonths(),period=monthLabel(selectedMonth),heading=personal?`Dashboard ${Utils.esc(owner)}`:'Dashboard Operasional',description=personal?`Brief, tugas, dan deadline yang terkait dengan ${Utils.esc(owner)}.`:'Ringkasan produksi dan pekerjaan tim. Analitik performa konten dipusatkan di Insight Tracker.';return `<div class="section-row"><div class="section-title"><h3>${heading}</h3><p>${description}</p></div><div class="actions"><span class="badge badge-blue">${personal?'Dashboard Saya':'Dashboard Tim'}</span><button class="btn" data-action="pdf-dashboard">PDF Dashboard</button></div></div>
    <div class="card card-pad dashboard-filter-card"><div class="dashboard-filter-row"><div><div class="cell-title">Periode Operasional</div><div class="cell-sub">Dashboard tidak menampilkan perbandingan insight versus target per konten.</div></div><div class="dashboard-filter-control"><label for="dashboardMonth">Tampilkan</label><select id="dashboardMonth" class="select"><option value="">Semua Data</option>${months.map(m=>`<option value="${m}" ${selectedMonth===m?'selected':''}>${Utils.esc(monthLabel(m))}</option>`).join('')}</select><span class="badge badge-blue">${Utils.esc(period)}</span></div></div></div>
    <div class="grid grid-5 kpi-grid">${kpi('🗂️',personal?'Brief Ditugaskan':'Total Brief',briefTotal,`Periode ${period}`,'#db2777','#fdf2f8')}${kpi('⚙️','Dalam Proses',produksi,'Planning + Produksi + Review','#ea580c','#fff7ed')}${kpi('🚀','Sudah Publish',publish,'Publish + Insight','#16a34a','#ecfdf5')}${kpi('✅','Tugas Aktif',active,`${done} tugas selesai`,'#2563eb','#eff6ff')}${kpi('⚠️','Terlambat',overdue,`${due} deadline hari ini`,'#e11d48','#fff1f2')}</div>
    ${personal?taskStatusCards(tasks):statusCards(briefs)}
    <div class="grid grid-2" style="margin-top:18px">${deadlineSection(tasks)}${recentBriefs(briefs)}</div>
    <div class="grid grid-2" style="margin-top:18px">${workloadSection(tasks)}${hotIssueSection()}</div>
    <div class="grid grid-3" style="margin-top:18px">${chartCard('Konten Pilar',`Distribusi pilar • ${period}`,'chartPillar')}${chartCard('Jenis Konten',`Format konten • ${period}`,'chartType')}${chartCard(personal?'Status Tugas':'Status Produksi',`${personal?'Posisi tugas':'Posisi brief'} • ${period}`,'chartStatus')}${chartCard(personal?'Distribusi Jobdesk':'Distribusi Tugas Petugas',`${personal?'Jumlah tugas per jobdesk':'Jumlah tugas per personel'} • ${period}`,'chartStaff')}${chartCard('Produktivitas',selectedMonth?'Jumlah brief per tanggal':'Brief lintas tanggal','chartWeekly')}</div>`}
  let chartTimer=0;
  function scheduleCharts(delay){
    clearTimeout(chartTimer);
    const mobile=window.matchMedia?.('(max-width: 760px)')?.matches;
    const run=()=>{if(location.hash==='#dashboard'||!location.hash)renderCharts()};
    const wait=Number(delay??(mobile?650:180));
    chartTimer=setTimeout(()=>{'requestIdleCallback' in window?requestIdleCallback(run,{timeout:900}):run()},wait);
  }
  function bind(){
    const select=Utils.q('#dashboardMonth');
    if(select)select.onchange=()=>{selectedMonth=select.value||'';Utils.q('#pageContent').innerHTML=page();bind();scheduleCharts(120)};
    scheduleCharts();
  }
  function print(){const briefs=scopedBriefs(),tasks=scopedTasks(briefs),personal=personalDashboard(),owner=Auth.session?.user?.nama||'Pengguna',period=monthLabel(selectedMonth),byStatus=personal?countBy(tasks,'status'):countBy(briefs,'status'),byPillar=countBy(briefs,'konten_pilar'),staff=countBy(tasks,personal?'jobdesk':'petugas'),title=personal?'DASHBOARD '+owner.toUpperCase():'DASHBOARD OPERASIONAL PRODUKSI';Utils.printDocument(title+' - '+period,`<h1 class="title">${Utils.esc(title)}</h1><div class="date">Periode: ${Utils.esc(period)} • Dicetak ${Utils.formatDate(Utils.today())}</div><div class="section"><h3>Ringkasan</h3><table><tr><th>Brief</th><th>Total Tugas</th><th>Tugas Selesai</th><th>Tugas Terlambat</th></tr><tr><td>${briefs.length}</td><td>${tasks.length}</td><td>${tasks.filter(t=>t.status==='Selesai').length}</td><td>${tasks.filter(t=>t.status!=='Selesai'&&Utils.toDateKey(t.deadline)&&Utils.toDateKey(t.deadline)<Utils.today()).length}</td></tr></table></div><div class="section"><h3>Status</h3><table><tr><th>Status</th><th>Jumlah</th></tr>${Object.entries(byStatus).map(([k,v])=>`<tr><td>${Utils.esc(k)}</td><td>${v}</td></tr>`).join('')}</table></div><div class="section"><h3>Konten Pilar</h3><table><tr><th>Pilar</th><th>Jumlah</th></tr>${Object.entries(byPillar).map(([k,v])=>`<tr><td>${Utils.esc(k)}</td><td>${v}</td></tr>`).join('')}</table></div><div class="section"><h3>${personal?'Distribusi Jobdesk':'Distribusi Tugas Petugas'}</h3><table><tr><th>${personal?'Jobdesk':'Petugas'}</th><th>Jumlah Tugas</th></tr>${Object.entries(staff).map(([k,v])=>`<tr><td>${Utils.esc(k)}</td><td>${v}</td></tr>`).join('')}</table></div>`)}
  return {page,renderCharts,scheduleCharts,bind,print};
})()

/* ================================================================
   BRIEF MODULE
================================================================ */
const EditorReferences=(()=>{
  let sequence=0;
  async function prepare(){
    const ready=ReferenceManager.ready()&&(!StaffRoster.canView()||StaffRoster.hasSnapshot());
    if(ready){ReferenceManager.ensure().catch(()=>{});if(StaffRoster.canView())StaffRoster.ensure().catch(()=>{});return true}
    const ticket=++sequence;
    Utils.modal('Menyiapkan Editor',`<div class="empty" data-editor-preparing="${ticket}"><div class="skeleton" style="height:70px"></div><p>Memuat daftar staf dan template…</p></div>`,`<button class="btn" data-close-modal>Batal</button>`);
    try{
      await Promise.all([ReferenceManager.ensure(),StaffRoster.canView()?StaffRoster.ensure():Promise.resolve()]);
      return !!Utils.q(`[data-editor-preparing="${ticket}"]`);
    }catch(e){if(Utils.q(`[data-editor-preparing="${ticket}"]`)){Utils.closeModal();Utils.toast('Editor belum dapat dibuka: '+e.message,'error')}return false}
  }
  return {prepare};
})();
const BriefModule = (() => {
  const DEFAULT_EQUIPMENT=['Kamera','Tripod','Wireless Mic','Gimbal','Lighting','Smartphone','Powerbank','Laptop'];
  function briefDefaultSettings(){const raw=Store.systemSettings?.brief_defaults||{};const equipment=Array.isArray(raw.equipment)&&raw.equipment.length?raw.equipment:DEFAULT_EQUIPMENT;const selected=Array.isArray(raw.default_selected)?raw.default_selected:equipment.slice(0,3);return {equipment:[...new Set(equipment.map(x=>String(x||'').trim()).filter(Boolean))],default_selected:[...new Set(selected.map(x=>String(x||'').trim()).filter(Boolean))]}}
  function briefEquipment(b={}){const raw=Array.isArray(b.peralatan)?b.peralatan:Utils.parseJSON(b.peralatan,[]);return Array.isArray(raw)?raw.map(x=>String(x||'').trim()).filter(Boolean):[]}
  function equipmentChecks(b={}){const cfg=briefDefaultSettings(),saved=briefEquipment(b),selected=b.id?saved:cfg.default_selected,all=[...new Set([...cfg.equipment,...saved])];return all.map(item=>`<label class="check"><input type="checkbox" name="brief_equipment" value="${Utils.esc(item)}" ${selected.includes(item)?'checked':''}>${Utils.esc(item)}</label>`).join('')}
  const canEdit=()=>Auth.has('brief.edit');
  const canCreate=()=>Auth.has('brief.create');
  const canArchive=()=>Auth.has('brief.archive');
  const detailInflight=new Map();
  let sortKey='tanggal',sortDir='desc',pageIndex=1,pageSize=10;
  const remote={rows:[],total:0,totalPages:1,summary:null,loaded:false,busy:false,seq:0,userKey:''};
  const LOCAL_FAST_THRESHOLD=600;
  const shouldUseRemote=()=>false;
  function briefSummaryData(rows){return {total:rows.length,active:rows.filter(b=>['Planning','Produksi','Review'].includes(String(b.status))).length,published:rows.filter(b=>['Publish','Insight'].includes(String(b.status))).length,draft:rows.filter(b=>String(b.status||'Draft')==='Draft').length,overdue:rows.filter(b=>briefDeadlineInfo(b).className==='overdue').length}}
  function sortValue(b,key){if(key==='petugas')return (b.petugas||[]).join(', ').toLowerCase();if(key==='tanggal')return Utils.toDateKey(b.tanggal);if(key==='insight_reach')return Number(b.insight_reach)||0;return String(b[key]??'').toLowerCase()}
  function sortRows(rows){return [...rows].sort((a,b)=>{const av=sortValue(a,sortKey),bv=sortValue(b,sortKey);if(av===bv)return 0;return (av>bv?1:-1)*(sortDir==='asc'?1:-1)})}
  function sortTh(label,key){const icon=sortKey===key?(sortDir==='asc'?'▲':'▼'):'↕';return `<button type="button" class="sort-btn" data-brief-sort="${key}">${label}<span>${icon}</span></button>`}

  function filtered(){const q=(Utils.q('#briefSearch')?.value||'').toLowerCase(),date=Utils.q('#briefDate')?.value||'',status=Utils.q('#briefStatus')?.value||'',pillar=Utils.q('#briefPillar')?.value||'',cat=Utils.q('#briefCategory')?.value||'',pic=Utils.q('#briefPic')?.value||'',archive=Utils.q('#briefArchive')?.value||'active';return (Store.briefs||[]).filter(b=>{const archived=!!b.archived,picMatch=!pic||(b.petugas_ids||[]).map(String).includes(String(pic))||(b.petugas||[]).includes(pic);return (archive==='all'||(archive==='archived'?archived:!archived))&&(!q||[b.id,b.judul,b.konten_pilar,b.kategori_konten,b.status,b.approval_status,(b.petugas||[]).join(' ')].join(' ').toLowerCase().includes(q))&&(!date||Utils.sameDate(b.tanggal,date))&&(!status||b.status===status)&&(!pillar||Config.resolvePillar(b.konten_pilar)===Config.resolvePillar(pillar))&&(!cat||b.kategori_konten===cat)&&picMatch})}
  function waStatusMap(b){const map=Utils.parseJSON(b?.wa_sent_status,{});return map&&typeof map==='object'&&!Array.isArray(map)?map:{}}
  function waStatusEntry(map,name){if(!map||!name)return null;if(map[name])return map[name];const normalized=String(name).trim().toLowerCase();const key=Object.keys(map).find(k=>String(k).trim().toLowerCase()===normalized);return key?map[key]:null}
  function waSummaryHtml(b){const people=[...new Set((b.petugas||[]).map(x=>String(x||'').trim()).filter(Boolean))],map=waStatusMap(b),entries=people.map(name=>waStatusEntry(map,name)),sentCount=entries.filter(entry=>entry&&entry.sent_at&&!entry.syncing).length,syncingCount=entries.filter(entry=>entry&&entry.syncing).length;if(!people.length)return '<span class="badge badge-gray">WA: belum ada PIC</span>';if(syncingCount)return `<span class="badge badge-blue">⏳ Menyimpan WA...</span>`;const cls=sentCount===people.length?'green':sentCount>0?'orange':'gray';const icon=sentCount===people.length?'✓ ':'';return `<span class="badge badge-${cls}" title="${sentCount} dari ${people.length} petugas sudah dikirim">${icon}WA ${sentCount}/${people.length} terkirim</span>`}
  function briefDeadlineInfo(b){
    const completed=['Publish','Insight'].includes(String(b?.status||''));
    const key=Utils.toDateKey(b?.deadline);if(!key)return {className:'',label:'Deadline belum diisi'};
    if(completed)return {className:'done',label:'Selesai'};
    const today=Utils.today();
    if(key<today)return {className:'overdue',label:'Terlambat'};
    if(key===today)return {className:'today',label:'Hari ini'};
    const days=Math.round((new Date(key+'T00:00:00')-new Date(today+'T00:00:00'))/86400000);
    return days<=3?{className:'soon',label:`${days} hari lagi`}:{className:'',label:`${days} hari lagi`};
  }
  function briefSummaryHtml(rows){
    const total=rows.length,active=rows.filter(b=>['Planning','Produksi','Review'].includes(String(b.status))).length,published=rows.filter(b=>['Publish','Insight'].includes(String(b.status))).length,draft=rows.filter(b=>String(b.status||'Draft')==='Draft').length,overdue=rows.filter(b=>briefDeadlineInfo(b).className==='overdue').length;
    return `<div class="entity-summary-grid"><div class="entity-summary-card accent"><span>Total Brief</span><strong>${total}</strong><small>Data sesuai filter aktif</small></div><div class="entity-summary-card"><span>Sedang Berjalan</span><strong>${active}</strong><small>Planning, Produksi, dan Review</small></div><div class="entity-summary-card success"><span>Publish / Insight</span><strong>${published}</strong><small>Konten selesai atau telah dianalisis</small></div><div class="entity-summary-card"><span>Draft</span><strong>${draft}</strong><small>Masih perlu dilengkapi</small></div><div class="entity-summary-card ${overdue?'danger':''}"><span>Terlambat</span><strong>${overdue}</strong><small>Deadline lewat dan belum selesai</small></div></div>`;
  }
  function briefSummaryRemote(s){
    s=s||{total:0,active:0,published:0,draft:0,overdue:0};
    return `<div class="entity-summary-grid"><div class="entity-summary-card accent"><span>Total Brief</span><strong>${s.total||0}</strong><small>Data sesuai filter aktif</small></div><div class="entity-summary-card"><span>Sedang Berjalan</span><strong>${s.active||0}</strong><small>Planning, Produksi, dan Review</small></div><div class="entity-summary-card success"><span>Publish / Insight</span><strong>${s.published||0}</strong><small>Konten selesai atau telah dianalisis</small></div><div class="entity-summary-card"><span>Draft</span><strong>${s.draft||0}</strong><small>Masih perlu dilengkapi</small></div><div class="entity-summary-card ${(s.overdue||0)?'danger':''}"><span>Terlambat</span><strong>${s.overdue||0}</strong><small>Deadline lewat dan belum selesai</small></div></div>`
  }

  function page(){const userKey=String(Auth.session?.user?.id||Auth.session?.user?.username||'');if(remote.userKey!==userKey){Object.assign(remote,{rows:[],total:0,totalPages:1,summary:null,loaded:false,busy:false,userKey});pageIndex=1}if(Store.isModuleReady('briefs')){const localRows=sortRows(filtered());remote.total=localRows.length;remote.totalPages=Math.max(1,Math.ceil(localRows.length/pageSize));pageIndex=Math.min(Math.max(1,pageIndex),remote.totalPages);remote.rows=localRows.slice((pageIndex-1)*pageSize,pageIndex*pageSize);remote.summary=briefSummaryData(localRows);remote.loaded=true}return `<div class="section-row"><div class="section-title"><h3>Daftar Brief Konten</h3><p>Kelola brief aktif dan arsip. Cache-first aktif: daftar ringan disimpan di perangkat, server hanya mengirim perubahan.</p></div><div class="actions">${canCreate()?'<button class="btn btn-primary" data-action="new-brief">＋ Buat Brief</button><button class="btn btn-soft" data-action="import-brief">⇧ Impor Excel</button><a class="btn" href="./templates/Template_Impor_Brief.xlsx?v=1.34.1" download="Template_Impor_Brief.xlsx">⇩ Template Brief</a>':''}<button class="btn" data-action="export-brief">⇩ Excel</button></div></div><div id="briefSummary">${remote.loaded?briefSummaryRemote(remote.summary):briefSummaryRemote()}</div><div class="card card-pad brief-page-card"><div class="toolbar"><input id="briefSearch" class="input search-small" placeholder="Cari judul, pilar, status, atau PIC..."><input id="briefDate" class="input" type="date" title="Filter tanggal tayang"><select id="briefStatus" class="select"><option value="">Semua status</option>${opts(Config.briefStatuses)}</select><select id="briefPillar" class="select"><option value="">Semua pilar</option>${opts(Config.pillars)}</select><select id="briefCategory" class="select"><option value="">Semua format</option>${opts(Config.categories)}</select><select id="briefPic" class="select"><option value="">Semua PIC</option>${Store.accountOptions().map(a=>`<option value="${Utils.esc(a.id||a.nama)}">${Utils.esc(a.nama)}</option>`).join('')}</select><select id="briefArchive" class="select"><option value="active">Data aktif</option><option value="archived">Arsip</option><option value="all">Semua data</option></select><select id="briefPageSize" class="select"><option value="10" ${pageSize===10?'selected':''}>10 / halaman</option><option value="25" ${pageSize===25?'selected':''}>25 / halaman</option><option value="50" ${pageSize===50?'selected':''}>50 / halaman</option></select></div><div id="briefTable">${remote.loaded?table(remote.rows):'<div class="card-pad"><div class="skeleton" style="height:120px"></div></div>'}</div><div id="briefPager">${remote.loaded?pagerHtml(remote.total):''}</div><div class="entity-table-meta"><span id="briefResultCount">${remote.loaded?resultText(remote.total):'Memuat brief...'}</span><button type="button" class="btn btn-sm" id="briefResetFilters">Reset Filter</button></div></div>`}
  function table(rows){
    rows=sortRows(rows);if(!rows.length)return empty('Belum ada brief yang sesuai filter.');
    const desktopRows=rows.map(b=>{const pillar=Config.resolvePillar(b.konten_pilar),pillarColor=Config.getPillarColor(pillar),pillarText=Config.getPillarTextColor(pillar),due=briefDeadlineInfo(b),people=(b.petugas||[]).slice(0,3),more=Math.max(0,(b.petugas||[]).length-people.length);return `<tr class="${b.archived?'archived-row':''}"><td><div class="cell-title">${Utils.esc(b.judul)}${b._sync_pending?'<span class="sync-pending-badge">Sinkronisasi</span>':''}${b.archived?'<span class="archive-badge">ARSIP</span>':''}</div><div class="cell-sub">${Utils.esc((b.detail_brief||'').slice(0,125)||[b.status,b.approval_status,(b.petugas||[]).join(', ')].filter(Boolean).join(' • ')||'Detail lengkap dimuat saat dibuka.')}</div></td><td><strong>${Utils.formatDate(b.tanggal)}</strong><div class="deadline-line"><span class="cell-sub" style="margin:0">Deadline ${Utils.formatDate(b.deadline)}</span><span class="deadline-chip ${due.className}">${due.label}</span></div></td><td><span class="pillar-badge" style="background:${pillarColor};color:${pillarText}">${Utils.esc(pillar)}</span><div class="cell-sub">${Utils.esc(b.kategori_konten||'-')}</div></td><td>${people.map(x=>`<span class="badge badge-gray">${Utils.esc(x)}</span>`).join(' ')||'-'}${more?` <span class="badge badge-gray">+${more}</span>`:''}</td><td><div class="workflow-stack">${Utils.statusBadge(b.status||'Draft')}${Utils.statusBadge(b.approval_status||'Draft')}${statusAuditHtml(b)}</div></td><td><div class="distribution-stack">${waSummaryHtml(b)}<span class="cell-sub" style="margin:0">${(b.petugas||[]).length} petugas</span></div></td><td><strong>${Utils.num(b.insight_reach)}</strong><div class="cell-sub">Target realistis ${Utils.num(b.target_realistis)}</div></td><td><div class="actions"><button class="btn btn-sm" data-action="view-brief" data-id="${b.id}" title="Detail brief">👁 Detail</button><button class="btn btn-sm btn-icon" data-action="copy-brief" data-id="${b.id}" title="Salin brief">💬</button>${canEdit()?`<button class="btn btn-sm btn-icon" data-action="edit-brief" data-id="${b.id}" title="Edit">✎</button>`:''}${canArchive()?`<button class="btn btn-sm btn-icon" data-action="archive-brief" data-id="${b.id}" data-archived="${!b.archived}" title="${b.archived?'Pulihkan':'Arsipkan'}">${b.archived?'↩':'📦'}</button>${b.archived?`<button class="btn btn-sm btn-icon btn-danger" data-action="delete-brief" data-id="${b.id}" title="Hapus permanen">🗑</button>`:''}`:''}</div></td></tr>`}).join('');
    const mobileCards=rows.map(b=>{const pillar=Config.resolvePillar(b.konten_pilar),pillarColor=Config.getPillarColor(pillar),pillarText=Config.getPillarTextColor(pillar),due=briefDeadlineInfo(b),people=b.petugas||[];return `<article class="brief-mobile-card ${b.archived?'archived':''}" style="--brief-color:${pillarColor}"><div class="brief-mobile-head"><div><h4>${Utils.esc(b.judul)}${b._sync_pending?'<span class="sync-pending-badge">Sinkronisasi</span>':''}</h4><p>${Utils.esc((b.detail_brief||'Detail brief belum diisi.').slice(0,180))}</p></div><div class="brief-mobile-status">${Utils.statusBadge(b.status||'Draft')}${Utils.statusBadge(b.approval_status||'Draft')}${statusAuditHtml(b,true)}</div></div><div class="brief-mobile-meta"><div><span>Tanggal Tayang</span><strong>${Utils.formatDate(b.tanggal)}</strong></div><div><span>Deadline</span><strong>${Utils.formatDate(b.deadline)}</strong><div class="deadline-line"><span class="deadline-chip ${due.className}">${due.label}</span></div></div><div><span>Pilar / Format</span><strong><span class="pillar-badge" style="background:${pillarColor};color:${pillarText}">${Utils.esc(pillar)}</span></strong><small class="task-source">${Utils.esc(b.kategori_konten||'-')}</small></div><div><span>Insight / Target</span><strong>${Utils.num(b.insight_reach)} / ${Utils.num(b.target_realistis)}</strong></div></div><div class="brief-mobile-team">${people.slice(0,4).map(x=>`<span class="badge badge-gray">${Utils.esc(x)}</span>`).join('')||'<span class="badge badge-gray">Belum ada PIC</span>'}${people.length>4?`<span class="badge badge-gray">+${people.length-4}</span>`:''}</div><div class="brief-mobile-footer"><div>${waSummaryHtml(b)}</div><div class="brief-mobile-actions"><button class="btn btn-sm btn-primary" data-action="view-brief" data-id="${b.id}">👁 Detail</button><button class="btn btn-sm btn-icon" data-action="copy-brief" data-id="${b.id}" title="Salin brief">💬</button>${canEdit()?`<button class="btn btn-sm btn-icon" data-action="edit-brief" data-id="${b.id}" title="Edit">✎</button>`:''}${canArchive()?`<button class="btn btn-sm btn-icon" data-action="archive-brief" data-id="${b.id}" data-archived="${!b.archived}" title="${b.archived?'Pulihkan':'Arsipkan'}">${b.archived?'↩':'📦'}</button>${b.archived?`<button class="btn btn-sm btn-icon btn-danger" data-action="delete-brief" data-id="${b.id}" title="Hapus permanen">🗑</button>`:''}`:''}</div></div></article>`}).join('');
    return `<div class="brief-desktop-table"><div class="table-wrap"><table><thead><tr><th>${sortTh('Brief','judul')}</th><th>${sortTh('Jadwal','tanggal')}</th><th>${sortTh('Pilar / Format','konten_pilar')}</th><th>${sortTh('PIC','petugas')}</th><th>${sortTh('Workflow','status')}</th><th>Distribusi</th><th>${sortTh('Insight','insight_reach')}</th><th>Aksi</th></tr></thead><tbody>${desktopRows}</tbody></table></div></div><div class="brief-mobile-list">${mobileCards}</div>`
  }
  function empty(t){return `<div class="empty"><div class="empty-icon">🗂️</div><strong>${t}</strong></div>`}
  function opts(arr,val=''){return arr.map(x=>`<option ${x===val?'selected':''}>${Utils.esc(x)}</option>`).join('')}
  function audienceChecks(selected=[]){return Config.audiences.map(a=>`<label class="check"><input type="checkbox" name="target_audience" value="${Utils.esc(a)}" ${selected.includes(a)?'checked':''}>${Utils.esc(a)}</label>`).join('')}
  function briefHotStatus(h){const raw=String(h?.status||h?.status_tindak_lanjut||'').trim().toLowerCase();if(['dijadikan brief','sudah dijadikan brief','brief'].includes(raw))return 'Dijadikan Brief';if(['selesai','sudah ditindaklanjuti','sudah'].includes(raw))return 'Selesai';if(['proses','sedang diproses','ditindaklanjuti','dipantau','monitoring'].includes(raw))return 'Dipantau';if(['diabaikan','abaikan'].includes(raw))return 'Diabaikan';return 'Baru'}
  function availableHotIssuesForBrief(b={}){const hotIds=new Set((Store.hotIssues||[]).map(h=>String(h.id))),current=String(b.hot_issue_id||((b.source_id&&hotIds.has(String(b.source_id)))?b.source_id:'')||''),linked=new Set();(Store.briefs||[]).forEach(row=>{if(row.archived||String(row.id||'')===String(b.id||''))return;[row.hot_issue_id,row.source_id].filter(Boolean).map(String).forEach(id=>{if(hotIds.has(id))linked.add(id)})});return (Store.hotIssues||[]).filter(h=>{const id=String(h.id);return id===current||(briefHotStatus(h)==='Baru'&&!linked.has(id))}).sort((a,z)=>String(z.updated_at||z.tanggal||'').localeCompare(String(a.updated_at||a.tanggal||'')))}
  function briefHotIssueOptions(b={}){const current=String(b.hot_issue_id||b.source_id||''),rows=availableHotIssuesForBrief(b);return `<option value="">${rows.length?'Tidak ada':'Tidak ada Hot Issue Baru yang belum ditautkan'}</option>${rows.map(h=>`<option value="${Utils.esc(h.id)}" ${String(h.id)===current?'selected':''}>${Utils.esc(h.judul||h.id)}${String(h.id)===current?' • tertaut ke brief ini':''}</option>`).join('')}`}
  function teamRow(a={petugas_id:'',petugas:'',jobdesk:[]}){
    const accounts=Store.accountOptions(),matched=Store.accountById(a.petugas_id)||Store.accountByName(a.petugas),selected=String(matched?.id||a.petugas_id||''),retained=!!(a.petugas||a.petugas_id)&&(!matched||!StaffRoster.isActive(matched)),name=matched?.nama||a.petugas||'',jobs=Array.isArray(a.jobdesk)?a.jobdesk:String(a.jobdesk||'').split(',').map(x=>x.trim()).filter(Boolean);
    return `<div class="team-row"><select class="select team-person" ${retained?'':'required'} data-original-person-id="${Utils.esc(selected)}" data-original-person-name="${Utils.esc(name)}" data-retained-person-id="${retained?Utils.esc(selected):''}" data-retained-person-name="${retained?Utils.esc(name):''}"><option value="">${retained?'Pertahankan penugasan sebelumnya':'Pilih petugas aktif'}</option>${accounts.map(acc=>`<option value="${Utils.esc(acc.id)}" data-name="${Utils.esc(acc.nama)}" ${!retained&&String(acc.id)===selected?'selected':''}>${Utils.esc(acc.nama)}${acc.role?` • ${Utils.esc(acc.role)}`:''}</option>`).join('')}</select><input class="input team-jobs" list="jobdeskList" value="${Utils.esc(jobs.join(', '))}" placeholder="Pilih/ketik jobdesk, pisahkan dengan koma"><button type="button" class="btn btn-icon btn-danger remove-team">✕</button>${retained?`<small class="team-person-history">Penugasan sebelumnya: ${Utils.esc(name)}. Pilih staf aktif untuk mengganti.</small>`:''}</div>`;
  }
  function form(b={}){const defaults=InsightTracker.defaultTargetsForBrief(b),cachedLinks=InsightTracker.peekBriefLinks(b.id),readyLinks=Array.isArray(b.publication_links)&&b.publication_links.length?b.publication_links:Array.isArray(cachedLinks)&&cachedLinks.length?cachedLinks:(b.link_konten?[{url:b.link_konten,platform:InsightTracker.detectPlatform(b.link_konten),account_label:''}]:[]);return `<form id="briefForm"><input type="hidden" name="id" value="${Utils.esc(b.id||'')}"><input type="hidden" name="content_pillar_id" value="${Utils.esc(b.content_pillar_id||'')}"><input type="hidden" name="master_prompt_id" value="${Utils.esc(b.master_prompt_id||'')}"><input type="hidden" name="master_prompt_name" value="${Utils.esc(b.master_prompt_name||'')}"><input type="hidden" name="master_prompt_version" value="${Utils.esc(b.master_prompt_version||'')}"><input type="hidden" name="source_id" value="${Utils.esc(b.source_id||b.hot_issue_id||'')}"><input type="hidden" name="validation_status" value="${Utils.esc(b.validation_status||'')}"><div class="form-grid">
    <div class="form-group"><label>Gunakan Template</label><select id="briefTemplate" class="select"><option value="">Tanpa template</option>${Store.templates.map(t=>`<option value="${t.id}">${Utils.esc(t.nama)}</option>`).join('')}</select></div>
    <div class="form-group"><label>Tanggal Tayang *</label><input class="input" type="date" name="tanggal" required value="${Utils.esc(Utils.toDateKey(b.tanggal)||Utils.today())}"></div>
    <div class="form-group full"><label>Judul Brief *</label><input class="input" name="judul" required value="${Utils.esc(b.judul||'')}"></div>
    <div class="form-group full"><label>Detail Brief *</label><textarea data-text-editor class="textarea brief-detail-editor" name="detail_brief" required>${Utils.esc(b.detail_brief||'')}</textarea></div>
    <div class="form-group full"><label>Tujuan Konten</label><textarea data-text-editor class="textarea brief-purpose-editor" name="tujuan_konten">${Utils.esc(b.tujuan_konten||'')}</textarea></div>
    <div class="form-group"><label>Konten Pilar</label><select class="select" name="konten_pilar">${opts(Config.pillars,Config.resolvePillar(b.konten_pilar||Config.pillars[0]))}</select></div>
    <div class="form-group"><label>Kategori Konten</label><select class="select" name="kategori_konten">${opts(Config.categories,b.kategori_konten)}</select></div>
    <div class="form-group full"><label>Target Audience</label><div class="checks">${audienceChecks(b.target_audience||[])}</div><input class="input" name="custom_audience" style="margin-top:9px" placeholder="Custom audience" value="${Utils.esc(b.custom_audience||'')}"></div>
    <div class="form-group"><label>Referensi Hot Issue</label><select class="select" name="hot_issue_id">${briefHotIssueOptions(b)}</select><div class="file-note">Hanya menampilkan Hot Issue berstatus Baru yang belum ditautkan ke Brief lain. Saat mengedit, Hot Issue milik Brief ini tetap ditampilkan.</div></div>
    <div class="form-group"><label>Deadline Produksi *</label><input class="input" type="date" name="deadline" required value="${Utils.esc(Utils.toDateKey(b.deadline)||Utils.today())}"></div>
    <div class="form-group"><label>Target Realistis</label><input class="input" type="number" name="target_realistis" min="0" value="${Number(b.target_realistis)||defaults.realistis||0}"></div>
    <div class="form-group"><label>Target Optimis</label><input class="input" type="number" name="target_optimis" min="0" value="${Number(b.target_optimis)||defaults.optimis||0}"></div>
    <div class="form-group"><label>Target Ambisius</label><input class="input" type="number" name="target_ambisius" min="0" value="${Number(b.target_ambisius)||defaults.ambisius||0}"></div>
    <div class="form-group"><label>Status Produksi</label><select class="select" name="status">${opts(Config.briefStatuses,b.status||'Draft')}</select></div>
    <div class="form-group"><label>Approval Status</label><select class="select" name="approval_status">${opts(Config.approvalStatuses,b.approval_status||'Draft')}</select></div>
    <input type="hidden" name="insight_reach" value="${Number(b.insight_reach)||0}">
    <div class="form-group full"><div class="target-auto-note"><span>Target otomatis mengikuti Pengaturan berdasarkan kategori konten. Nilai tetap dapat diubah khusus untuk brief ini.</span><button type="button" class="btn btn-sm btn-soft" id="applyDefaultTargets">Terapkan Target Default</button></div></div>
    <div class="form-group full"><label>Link Publish Multi-Platform <span id="publicationRequiredMark" class="hidden" style="color:#be123c">• minimal satu link saat status Publish</span></label>${InsightTracker.publicationBuilderHtml(readyLinks)}<div class="cell-sub" id="publicationHelp">Tambahkan seluruh link publikasi. Instagram, TikTok, YouTube, Facebook, X, Threads, dan website dikenali serta diberi label otomatis.</div></div>
    <div class="form-group full">${InsightTracker.briefScreenshotBoxHtml()}</div>
    <div class="form-group full"><label>Hasil Performa</label><textarea data-text-editor class="textarea" name="hasil_performa">${Utils.esc(b.hasil_performa||'')}</textarea></div>
    <div class="form-group full"><label>🎒 Peralatan yang Dibawa</label><div class="checks" id="briefEquipmentChecks">${equipmentChecks(b)}</div><input class="input" name="equipment_custom" style="margin-top:9px" placeholder="Tambahan peralatan (pisahkan dengan koma), contoh: Drone, Kabel HDMI"><div class="cell-sub">Bisa memilih lebih dari satu. Daftar default dapat diatur di Pengaturan → Umum.</div></div>
    <div class="form-group full"><label>Petugas dan Jobdesk</label><div class="team-builder"><div id="teamRows">${(b.jobdesk?.length?b.jobdesk:[{}]).map(teamRow).join('')}</div><datalist id="jobdeskList">${Config.jobs.map(j=>`<option value="${Utils.esc(j)}">`).join('')}</datalist><button type="button" class="btn btn-sm btn-soft" id="addTeam">＋ Tambah Petugas</button><div class="cell-sub">Satu petugas dapat memiliki banyak jobdesk. Pisahkan jobdesk dengan koma.</div></div></div>
    </div></form>`}
  async function openForm(b={}){
    if(!await EditorReferences.prepare())return;
    Utils.modal(b.id?'Edit Brief':'Buat Brief',form(b),`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveBrief">${b.id?'Simpan Perubahan':'Buat Brief & Tugas'}</button>`,'wide brief-editor-modal');
    const f=Utils.q('#briefForm');if(!f)return;
    Utils.q('#addTeam').onclick=()=>Utils.q('#teamRows').insertAdjacentHTML('beforeend',teamRow());
    Utils.q('#teamRows').onclick=e=>{if(e.target.closest('.remove-team'))e.target.closest('.team-row').remove()};
    Utils.q('#briefTemplate').onchange=e=>{const t=Store.templates.find(x=>x.id===e.target.value);if(!t)return;f.elements.detail_brief.value=t.detail_brief||'';f.elements.tujuan_konten.value=t.tujuan_konten||'';f.elements.konten_pilar.value=Config.resolvePillar(t.konten_pilar||Config.pillars[0]);f.elements.kategori_konten.value=t.kategori_konten||Config.categories[0];InsightTracker.applyDefaultTargets(f,true)};
    f.elements.kategori_konten.addEventListener('change',()=>{if(!b.id)InsightTracker.applyDefaultTargets(f,true)});
    const markAiEdited=()=>{if(f.elements.validation_status&&f.elements.master_prompt_id?.value)f.elements.validation_status.value='MANUAL_EDIT'};
    ['judul','tujuan_konten','detail_brief'].forEach(name=>f.elements[name]?.addEventListener('input',markAiEdited));
    f.elements.konten_pilar?.addEventListener('change',()=>{if(f.elements.master_prompt_id?.value&&f.elements.konten_pilar.value!==String(b.konten_pilar||'')){f.elements.content_pillar_id.value='';f.elements.master_prompt_id.value='';f.elements.master_prompt_name.value='';f.elements.master_prompt_version.value='';f.elements.validation_status.value='MANUAL_EDIT'}});
    Utils.q('#applyDefaultTargets').onclick=()=>InsightTracker.applyDefaultTargets(f,true);
    InsightTracker.bindPublicationBuilder(f);
    InsightTracker.bindBriefScreenshotAi(f);
    const updatePublicationRequirement=()=>{const required=f.elements.status?.value==='Publish';Utils.q('#publicationRequiredMark',f)?.classList.toggle('hidden',!required);const help=Utils.q('#publicationHelp',f);if(help)help.textContent=required?'Status Publish membutuhkan minimal satu link publikasi yang valid. Platform akan dikenali otomatis.':'Link dapat ditambahkan kapan saja dan boleh kosong sebelum status Publish.'};
    f.elements.status?.addEventListener('change',updatePublicationRequirement);updatePublicationRequirement();
    Utils.q('#saveBrief').onclick=saveForm;
    setTimeout(()=>{if(!f.isConnected)return;f._draftController=FormDraft.attach(f,{entity:'brief',recordId:b.id||'new',captureExtra:()=>({teams:Utils.qa('.team-row',f).map(r=>({petugas_id:Utils.q('.team-person',r)?.value||Utils.q('.team-person',r)?.dataset.retainedPersonId||'',petugas:Utils.q('.team-person',r)?.dataset.retainedPersonName||'',jobdesk:(Utils.q('.team-jobs',r)?.value||'').split(',').map(x=>x.trim()).filter(Boolean)}))}),restoreExtra:extra=>{if(extra?.teams?.length)Utils.q('#teamRows').innerHTML=extra.teams.map(teamRow).join('')}})},0);
  }
  async function saveForm(){
    const f=Utils.q('#briefForm');if(!f.reportValidity())return;
    const d=Utils.formData(f);d.target_audience=Utils.qa('input[name="target_audience"]:checked',f).map(x=>x.value);const eqCustom=String(d.equipment_custom||'').split(',').map(x=>x.trim()).filter(Boolean);d.peralatan=[...new Set([...Utils.qa('input[name="brief_equipment"]:checked',f).map(x=>x.value),...eqCustom])];delete d.equipment_custom;d.target_realistis=Number(d.target_realistis)||0;d.target_optimis=Number(d.target_optimis)||0;d.target_ambisius=Number(d.target_ambisius)||0;d.insight_reach=Number(d.insight_reach)||0;
    const old=Store.briefs.find(x=>x.id===d.id);
    if(!InsightTracker.validatePublicationLinks(f)){Utils.toast('Periksa kembali link publikasi yang belum valid.','error');return}
    const publicationLinks=InsightTracker.collectPublicationLinks(f);
    if(d.status==='Publish'&&!publicationLinks.length){Utils.toast('Minimal satu link publish wajib diisi saat status Brief adalah Publish.','error');Utils.q('.publication-url',f)?.focus();return}
    d._publication_links=publicationLinks;d.link_konten=publicationLinks[0]?.url||'';
    d.jobdesk=Utils.qa('.team-row',f).map(r=>{const select=Utils.q('.team-person',r),raw=select.value,opt=select.selectedOptions?.[0],acc=Store.accountById(raw),name=acc?.nama||opt?.dataset?.name||select.dataset.retainedPersonName||'',storedId=acc?.id||select.dataset.retainedPersonId||'';return {petugas_id:storedId,petugas:name,jobdesk:Utils.q('.team-jobs',r).value.split(',').map(x=>x.trim()).filter(Boolean)}}).filter(x=>x.petugas&&x.jobdesk.length);
    d.petugas_ids=[...new Set(d.jobdesk.map(x=>x.petugas_id).filter(Boolean))];d.petugas=[...new Set(d.jobdesk.map(x=>x.petugas))];
    d._expected_updated_at=old?.updated_at||'';d._is_new=!old;d.tanggal=Utils.toDateKey(d.tanggal)||Utils.toDateKey(old?.tanggal)||Utils.today();d.deadline=Utils.toDateKey(d.deadline)||Utils.toDateKey(old?.deadline)||d.tanggal;d.created_by=old?.created_by||Auth.session.user.nama;
    if(!d.id){d.id=f.dataset.pendingBriefId||Utils.id('BRF');f.dataset.pendingBriefId=d.id}
    d._request_id=f.dataset.pendingRequestId||Utils.id('REQ');f.dataset.pendingRequestId=d._request_id;
    const btn=Utils.q('#saveBrief');if(btn.disabled)return;btn.disabled=true;
    try{
      const now=Utils.isoNow(),previous=old?JSON.parse(JSON.stringify(old)):null;
      if(old&&(String(old.status||'')!==String(d.status||'')||String(old.approval_status||'')!==String(d.approval_status||''))){
        d.status_updated_by=Auth.session?.user?.nama||'';d.status_updated_by_id=Auth.session?.user?.id||'';d.status_updated_at=now;
      }
      const optimistic={...(old||{}),...d,publication_links:publicationLinks,created_at:old?.created_at||now,updated_at:now,created_by:old?.created_by||d.created_by,_sync_pending:true,_sync_error:''};
      ['_request_id','_expected_updated_at','_is_new','_publication_links','_primary_link'].forEach(k=>delete optimistic[k]);
      const idx=(Store.briefs||[]).findIndex(x=>String(x.id)===String(optimistic.id));if(idx>=0)Store.briefs[idx]=optimistic;else Store.briefs.unshift(optimistic);
      Store.markDirty('briefs');Store.rebuildIndexes();InsightTracker.cacheBriefLinks(optimistic.id,publicationLinks);Store.persistCache('briefs').catch(()=>{});
      const accepted=await API.saveBriefWriteBehind(d,previous);if(!accepted?.queued)throw new Error(accepted?.error||'Antrean Brief tidak dapat disimpan.');
      delete f.dataset.pendingRequestId;delete f.dataset.pendingBriefId;f._draftController?.clear();Utils.closeModal();
      if(location.hash==='#briefs')refreshImmediate();
      Utils.toast(old?'Perubahan langsung diterapkan':'Brief langsung ditambahkan','success');
      // The durable queue was accepted before closing the editor.
    }catch(e){btn.disabled=false;if(!EditConflict.handle(e,'briefs'))Utils.toast('Penyimpanan gagal: '+e.message,'error')}
  }
  async function ensureFull(id,{silent=false}={}){
    const key=String(id||'');let b=Store.briefById(id);if(b&&!b._lite)return b;
    let work=detailInflight.get(key);
    if(!work){
      work=(async()=>{
        let current=Store.briefById(id);if(current&&!current._lite)return current;
        try{const cached=await ClientCache.getDetail('brief',id);const rec=cached?.record;if(rec?.id&&(!current?.updated_at||String(rec.updated_at||'')===String(current.updated_at||''))){rec._lite=false;Store.mergeRows('briefs',[rec]);return Store.briefById(id)}}catch{}
        const out=await API.call('getBriefDetail',{id},{skipQueue:true}),full=out?.record||out;if(full?.id){full._lite=false;Store.mergeRows('briefs',[full]);ClientCache.setDetail('brief',id,full).catch(()=>{});return Store.briefById(id)}
        return current||null;
      })();
      detailInflight.set(key,work);
      work.finally(()=>{if(detailInflight.get(key)===work)detailInflight.delete(key)}).catch(()=>{});
    }
    try{return await work}catch(e){if(!silent)Utils.toast('Detail Brief gagal dimuat: '+e.message,'error');return Store.briefById(id)||b||null}
  }
  function prefetch(id){return ensureFull(id,{silent:true})}
  async function openById(id){let b=Store.briefById(id);if(!b)return Utils.toast('Brief tidak ditemukan.','error');if(!b._lite)return openForm(b);Utils.modal('Edit Brief',`<div class="brief-detail-hero"><div class="brief-detail-icon">${Utils.initials(b.judul||'B')}</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.esc(b.id||'')}</div><h2>${Utils.esc(b.judul||'Brief')}</h2><div class="cell-sub">Menyiapkan detail dari cache/server…</div></div></div>`,`<button class="btn" data-close-modal>Batal</button>`,'small');b=await ensureFull(id);if(b)await openForm(b)}
  async function viewFull(id){
    const b=await ensureFull(id);if(!b)return;
    const cachedInsight=InsightTracker.peekBriefInsight(id),insightLoading=!cachedInsight;
    const readyLinks=Array.isArray(b.publication_links)&&b.publication_links.length?b.publication_links:(b.link_konten?[{platform:InsightTracker.detectPlatform(b.link_konten),url:b.link_konten,last_metrics:{}}]:[]),insightData=cachedInsight||{links:readyLinks,snapshots:[],aggregate:{primary:Number(b.insight_reach)||0}};
    const versions=(Store.versions||[]).filter(v=>v.brief_id===id).slice(0,8);
    const rawTeams=Utils.parseJSON(b.jobdesk,[]),teams=Array.isArray(rawTeams)?rawTeams:[];
    const parsedAudience=Utils.parseJSON(b.target_audience,null);
    const audience=Array.isArray(b.target_audience)?b.target_audience:(Array.isArray(parsedAudience)?parsedAudience:String(b.target_audience||'').split(',').map(x=>x.trim()).filter(Boolean));
    if(b.custom_audience)audience.push(b.custom_audience);
    const pillar=Config.resolvePillar(b.konten_pilar),pillarColor=Config.getPillarColor(pillar),pillarText=Config.getPillarTextColor(pillar);
    const issue=Store.hotIssueById(b.hot_issue_id);
    const metricNum=v=>{if(typeof v==='number')return Number.isFinite(v)?v:0;const raw=String(v??'').trim().replace(/\s/g,'').replace(/[^0-9,.-]/g,'');if(!raw)return 0;if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(raw))return Number(raw.replace(/\./g,'').replace(',','.'))||0;if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(raw))return Number(raw.replace(/,/g,''))||0;return Number(raw.replace(',','.'))||0};
    const insight=metricNum(insightData?.aggregate?.primary??b.insight_reach);
    const targetRow=(key,label,targetValue,currentInsight=insight)=>{const target=metricNum(targetValue),percent=target?Math.round(currentInsight/target*100):0,width=Math.min(100,Math.max(0,percent));return `<div class="brief-target-row"><div class="brief-target-head"><strong>${label}</strong><span>${target?percent+'%':'Target belum diisi'}</span></div><div class="brief-target-track"><span class="${key}" style="width:${width}%"></span></div><div class="brief-target-foot"><span>Target <strong>${target?Utils.num(target):'-'}</strong></span><span>Insight <strong>${Utils.num(currentInsight)}</strong></span></div></div>`};
    const sentStatus=waStatusMap(b);
    const buildTeamHtml=()=>teams.length?teams.map(a=>{const jobs=Array.isArray(a.jobdesk)?a.jobdesk:String(a.jobdesk||'').split(',').map(x=>x.trim()).filter(Boolean);return `<div class="brief-team-item"><div class="brief-team-avatar">${Utils.initials(a.petugas)}</div><div class="brief-team-info"><strong>${Utils.esc(a.petugas||'-')}</strong><div class="brief-job-list">${jobs.map(j=>`<span class="brief-job">${Utils.esc(j)}</span>`).join('')||'<span class="brief-job">Jobdesk belum diisi</span>'}</div></div></div>`}).join(''):'<p class="brief-detail-copy">Belum ada petugas dan jobdesk.</p>';
    const uniquePeople=[...new Set(teams.map(x=>x.petugas).filter(Boolean))];
    const buildWaDeliveryHtml=()=>uniquePeople.length?uniquePeople.map(name=>{const acc=(Store.accounts||[]).find(a=>String(a.nama||'').trim().toLowerCase()===String(name).trim().toLowerCase()),phone=acc?.whatsapp||acc?.no_wa||'',sent=waStatusEntry(sentStatus,name),isSyncing=!!sent?.syncing,isSent=!!sent?.sent_at&&!isSyncing,jobs=teams.filter(x=>String(x.petugas||'').trim().toLowerCase()===String(name).trim().toLowerCase()).flatMap(x=>Array.isArray(x.jobdesk)?x.jobdesk:[]),statusText=isSyncing?'⏳ Menyimpan status...':isSent?'✓ Sudah dikirim '+Utils.formatDateTime(sent.sent_at):'Belum dikirim';return `<div class="wa-delivery-item"><div class="wa-delivery-avatar">${Utils.initials(name)}</div><div class="wa-delivery-info"><strong>${Utils.esc(name)}</strong><span>${Utils.esc(jobs.join(', ')||'Petugas')}</span><span class="${isSent?'wa-sent':'wa-not-sent'}">${statusText}${phone?'':' • Nomor WA belum diisi'}</span></div>${Auth.has('brief.edit')?`<button class="btn btn-sm ${isSent?'btn-soft':'btn-primary'}" data-action="send-brief-wa" data-id="${b.id}" data-person="${Utils.esc(name)}" ${phone||isSyncing?'':'disabled'} ${isSyncing?'disabled':''}>${isSyncing?'Menyimpan...':isSent?'Kirim Ulang':'Kirim WA'}</button>`:''}</div>`}).join(''):'<p class="brief-detail-copy">Belum ada petugas untuk dikirim.</p>';
    const audienceHtml=audience.length?audience.map(a=>`<span class="brief-info-chip">${Utils.esc(a)}</span>`).join(''):'<span class="brief-info-chip">Belum ditentukan</span>';
    const equipment=briefEquipment(b),equipmentHtml=equipment.length?equipment.map(a=>`<span class="brief-info-chip">${Utils.esc(a)}</span>`).join(''):'<span class="brief-info-chip">Belum ditentukan</span>';
    const historyHtml=versions.length?versions.map(v=>`<div class="brief-history-item"><div><strong>${Utils.esc(v.edited_by||'Pengguna')}</strong><time>${Utils.formatDateTime(v.edited_at)}</time></div><p>${Utils.esc(v.changes||'Memperbarui brief')}</p></div>`).join(''):`<div class="brief-history-item"><p>${Store.lazyLoaded.versions?'Belum ada riwayat perubahan.':'Buka bagian ini untuk memuat riwayat perubahan.'}</p></div>`;
    const linkHtml=InsightTracker.briefLinksHtml(insightData,b);
    const platformInsightHtml=insightLoading?'<div class="brief-detail-copy"><strong>Data platform belum dimuat.</strong><div class="brief-load-actions"><button class="btn btn-sm btn-soft" type="button" data-load-brief-insight>📡 Muat Insight Terbaru</button></div></div>':InsightTracker.briefInsightSummaryHtml(insightData);
    const body=`<div class="brief-detail" data-brief-id="${Utils.esc(id)}">
      <div class="brief-detail-hero" style="--brief-pillar:${pillarColor}">
        <div class="brief-detail-icon" style="background:${pillarColor};color:${pillarText}">${Utils.initials(b.judul)}</div>
        <div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.esc(b.id||'BRIEF')} • Dibuat oleh ${Utils.esc(b.created_by||'-')}</div><h2>${Utils.esc(b.judul||'Tanpa judul')}</h2><div class="brief-detail-status">${Utils.statusBadge(b.status||'Draft')} ${Utils.statusBadge(b.approval_status||'Draft')}${statusAuditHtml(b)}</div></div>
        <span class="brief-pillar-chip" style="background:${pillarColor};color:${pillarText}">${Utils.esc(pillar)}</span>
      </div>
      <div class="brief-meta-grid">
        <div class="brief-meta-item"><div class="brief-meta-icon">📅</div><div><span>Tanggal Tayang</span><strong>${Utils.formatDate(b.tanggal)}</strong></div></div>
        <div class="brief-meta-item"><div class="brief-meta-icon">⏱</div><div><span>Deadline Produksi</span><strong>${Utils.formatDate(b.deadline)}</strong></div></div>
        <div class="brief-meta-item"><div class="brief-meta-icon">🎬</div><div><span>Format Konten</span><strong>${Utils.esc(b.kategori_konten||'-')}</strong></div></div>
        <div class="brief-meta-item"><div class="brief-meta-icon">👤</div><div><span>Terakhir Diperbarui</span><strong>${Utils.formatDateTime(b.updated_at||b.created_at)}</strong></div></div>
      </div>
      <div class="brief-detail-layout">
        <div class="brief-detail-stack">
          <section class="brief-detail-panel"><h3>🎯 Tujuan Konten</h3><div class="brief-detail-copy">${LongTextEditor.render(b.tujuan_konten||'-')}</div><hr class="brief-detail-divider"><h3>📝 Detail Brief</h3><div class="brief-detail-copy">${LongTextEditor.render(b.detail_brief||'-')}</div>${b.hasil_performa?`<hr class="brief-detail-divider"><h3>📊 Hasil Performa</h3><div class="brief-detail-copy">${LongTextEditor.render(b.hasil_performa)}</div>`:''}</section>
          <section class="brief-detail-panel"><h3>👥 Target Audience</h3><div class="brief-chip-list">${audienceHtml}</div></section>
          <section class="brief-detail-panel"><h3>🎒 Peralatan Produksi</h3><div class="brief-chip-list">${equipmentHtml}</div></section>
          <section class="brief-detail-panel"><h3>🧑‍💻 Tim dan Jobdesk</h3><div class="brief-team-grid" id="briefTeamGrid"><div class="lazy-detail-placeholder">Menyiapkan tim dan jobdesk...</div></div></section><section class="brief-detail-panel"><h3>💬 Distribusi Brief via WhatsApp</h3><p class="brief-detail-copy">Kirim brief ke nomor WhatsApp yang tersimpan pada akun masing-masing petugas.</p><div class="wa-delivery-list" id="briefWaDelivery"><div class="lazy-detail-placeholder">Menyiapkan distribusi WhatsApp...</div></div></section>
        </div>
        <div class="brief-detail-stack">
          <section class="brief-detail-panel"><div class="brief-insight-head"><h3 style="margin:0">📈 Insight vs Target</h3><div class="brief-insight-value"><span>Insight / Reach</span><strong id="briefInsightValue">${Utils.num(insight)}</strong></div></div><div class="brief-target-grid" id="briefTargetGrid">${targetRow('realistis','Target Realistis',b.target_realistis)}${targetRow('optimis','Target Optimis',b.target_optimis)}${targetRow('ambisius','Target Ambisius',b.target_ambisius)}</div></section>
          <section class="brief-detail-panel"><h3>📡 Insight per Platform</h3><div id="briefPlatformInsight">${platformInsightHtml}</div></section>
          <section class="brief-detail-panel"><h3>🔗 Referensi dan Publikasi</h3><div class="brief-detail-copy" style="margin-bottom:11px"><strong>Hot Issue:</strong> ${Utils.esc(issue?.judul||b.source_id||b.hot_issue_id||'Tidak ada referensi')}</div>${b.master_prompt_id?`<div class="brief-detail-copy" style="margin-bottom:11px"><strong>Audit Generasi AI:</strong><br>Pilar: ${Utils.esc(b.konten_pilar||'-')} (${Utils.esc(b.content_pillar_id||'-')})<br>Master Prompt: ${Utils.esc(b.master_prompt_name||b.master_prompt_id)} • v${Utils.esc(b.master_prompt_version||'-')}<br>Status: ${Utils.esc(b.validation_status||'-')}</div>`:''}<div id="briefPublicationLinks">${linkHtml}</div></section>
          <details class="brief-history" data-brief-history><summary>Riwayat Perubahan <span id="briefHistoryCount">(${versions.length})</span></summary><div class="brief-history-list" id="briefHistoryList">${historyHtml}</div></details>
        </div>
      </div>
    </div>`;
    const footer=`<button class="btn" data-close-modal>Tutup</button><button class="btn" data-action="pdf-brief" data-id="${b.id}">PDF</button><button class="btn btn-soft" data-action="copy-brief" data-id="${b.id}">Copy WA</button>${Auth.has('ai.use')?`<button class="btn" data-action="ai-review-brief" data-id="${b.id}">✨ Periksa AI</button>`:''}${canArchive()?`<button class="btn ${b.archived?'':'btn-danger'}" data-action="archive-brief" data-id="${b.id}" data-archived="${!b.archived}">${b.archived?'↩ Pulihkan':'📦 Arsip'}</button>`:''}${canEdit()?`<button class="btn btn-primary" data-action="edit-brief" data-id="${b.id}">Edit Brief</button>`:''}`;
    Utils.modal('Detail Brief',body,footer,'wide');
    const root=Utils.q('.brief-detail');
    Utils.idle(()=>{if(!root?.isConnected)return;const teamBox=Utils.q('#briefTeamGrid',root),waBox=Utils.q('#briefWaDelivery',root);if(teamBox)teamBox.innerHTML=buildTeamHtml();if(waBox)waBox.innerHTML=buildWaDeliveryHtml()},100);
    const applyInsight=data=>{
      if(!root?.isConnected||String(root.dataset.briefId)!==String(id))return;
      const fresh=metricNum(data?.aggregate?.primary??b.insight_reach),value=Utils.q('#briefInsightValue',root),targets=Utils.q('#briefTargetGrid',root),platformBox=Utils.q('#briefPlatformInsight',root),linksBox=Utils.q('#briefPublicationLinks',root);
      if(value)value.textContent=Utils.num(fresh);
      if(targets)targets.innerHTML=targetRow('realistis','Target Realistis',b.target_realistis,fresh)+targetRow('optimis','Target Optimis',b.target_optimis,fresh)+targetRow('ambisius','Target Ambisius',b.target_ambisius,fresh);
      if(platformBox)platformBox.innerHTML=InsightTracker.briefInsightSummaryHtml(data);
      if(linksBox)linksBox.innerHTML=InsightTracker.briefLinksHtml(data,b)
    };
    const loadInsight=async(force=false)=>{const box=Utils.q('#briefPlatformInsight',root);if(box)box.innerHTML='<div class="brief-detail-copy"><span class="skeleton" style="display:block;height:64px"></span><small>Memuat insight...</small></div>';try{applyInsight(await InsightTracker.getBriefInsight(id,{force}))}catch(e){if(box)box.innerHTML=`<div class="login-note"><strong>Insight platform belum dapat dimuat.</strong><br>${Utils.esc(e.message)}<div style="margin-top:8px"><button class="btn btn-sm btn-soft" data-retry-brief-insight>🔄 Coba Lagi</button></div></div>`;Utils.q('[data-retry-brief-insight]',root)?.addEventListener('click',()=>loadInsight(true),{once:true})}};
    Utils.q('[data-load-brief-insight]',root)?.addEventListener('click',()=>loadInsight(false),{once:true});
    const history=Utils.q('[data-brief-history]',root);
    if(history)history.addEventListener('toggle',async()=>{if(!history.open||history.dataset.loading||history.dataset.loaded)return;history.dataset.loading='1';const list=Utils.q('#briefHistoryList',root);if(list)list.innerHTML='<div class="brief-history-item"><p>Memuat riwayat...</p></div>';try{const out=await API.call('getBriefHistory',{brief_id:id,limit:8});const rows=out?.rows||[];history.dataset.loaded='1';if(list)list.innerHTML=rows.length?rows.map(v=>`<div class="brief-history-item"><div><strong>${Utils.esc(v.edited_by||'Pengguna')}</strong><time>${Utils.formatDateTime(v.edited_at)}</time></div><p>${Utils.esc(v.changes||'Memperbarui brief')}</p></div>`).join(''):'<div class="brief-history-item"><p>Belum ada riwayat perubahan.</p></div>';const count=Utils.q('#briefHistoryCount',root);if(count)count.textContent=`(${rows.length})`}catch(e){if(list)list.innerHTML=`<div class="brief-history-item"><p>Riwayat gagal dimuat: ${Utils.esc(e.message)}</p></div>`}finally{delete history.dataset.loading}}, {once:false})
  }
  function view(id){const b=Store.briefById(id);if(!b)return;if(!b._lite)return viewFull(id);Utils.modal('Detail Brief',`<div class="brief-detail"><div class="brief-detail-hero"><div class="brief-detail-icon">${Utils.initials(b.judul||'B')}</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.esc(b.id||'BRIEF')} • ${Utils.formatDate(b.tanggal)}</div><h2>${Utils.esc(b.judul||'Tanpa judul')}</h2><div class="brief-detail-status">${Utils.statusBadge(b.status||'Draft')} ${Utils.statusBadge(b.approval_status||'Draft')}${statusAuditHtml(b)}</div></div></div><div class="brief-detail-panel"><strong>Detail tersedia dari cache ringan.</strong><p class="brief-detail-copy">Detail lengkap sedang dilengkapi di belakang layar.</p></div></div>`,`<button class="btn" data-close-modal>Tutup</button>${canArchive()?`<button class="btn btn-danger" data-action="archive-brief" data-id="${b.id}" data-archived="${!b.archived}">${b.archived?'↩ Pulihkan':'📦 Arsip'}</button>`:''}${canEdit()?`<button class="btn btn-primary" data-action="edit-brief" data-id="${b.id}">Edit Brief</button>`:''}`,'wide');prefetch(id).then(full=>{if(full&&Utils.q('.modal-overlay'))viewFull(id)}).catch(()=>{})}
  function viewCalendar(id){return view(id)}
    function normalizeWa(value){let n=String(value||'').replace(/\D/g,'');if(n.startsWith('0'))n='62'+n.slice(1);if(!n.startsWith('62'))n='62'+n;return n}
  async function sendWhatsApp(briefId,person){
    const b=Store.briefById(briefId);
    if(!b){Utils.toast('Brief tidak ditemukan.','error');return}
    const acc=(Store.accounts||[]).find(a=>String(a.nama||'').trim().toLowerCase()===String(person||'').trim().toLowerCase());
    const phone=normalizeWa(acc?.whatsapp||acc?.no_wa);
    if(!phone){Utils.toast('Nomor WhatsApp petugas belum diisi pada menu Akun.','error');return}

    const personal=`Halo *${person}*, berikut brief dan tugas Anda.

${waText(b)}

Mohon konfirmasi setelah brief diterima.`;
    const waUrl=`https://wa.me/${phone}?text=${encodeURIComponent(personal)}`;
    const opened=window.open(waUrl,'_blank');
    if(!opened){Utils.toast('WhatsApp diblokir browser. Izinkan pop-up lalu coba lagi.','error');return}

    const previous=waStatusMap(b);
    const optimistic={...previous,[person]:{syncing:true,sent_at:Utils.isoNow(),sent_by:Auth.session.user.nama,phone}};
    b.wa_sent_status=optimistic;
    refreshTable();
    view(briefId);

    const finalMap={...previous,[person]:{status:'sent',sent_at:Utils.isoNow(),sent_by:Auth.session.user.nama,phone}};b.wa_sent_status=finalMap;b.updated_at=Utils.isoNow();refreshTable();view(briefId);Store.persistCache().catch(()=>{});Utils.toast(`WhatsApp dibuka • status ${person} disinkronkan di latar`,'success');API.backgroundWrite('markBriefWhatsAppSent',{brief_id:b.id,person,phone},{collection:'briefs',operation:'field',route:'briefs',id:b.id,previous:{...b,wa_sent_status:previous},label:'Status WhatsApp'})
  }
  function waText(b){const team=(b.jobdesk||[]).map(a=>`${a.petugas} (${(a.jobdesk||[]).join(', ')})`).join('; '),equipment=briefEquipment(b);return `🎬 *BRIEF KONTEN*\n\n📌 Judul:\n${b.judul}\n\n🎯 Tujuan:\n${b.tujuan_konten||'-'}\n\n📝 Detail:\n${b.detail_brief||'-'}\n\n👥 Target Audience:\n${[...(b.target_audience||[]),b.custom_audience].filter(Boolean).join(', ')||'-'}\n\n📂 Pilar:\n${b.konten_pilar||'-'}\n\n🎥 Format:\n${b.kategori_konten||'-'}\n\n👤 Tim:\n${team||'-'}\n\n🎒 Peralatan yang Dibawa:\n${equipment.length?equipment.map(x=>'• '+x).join('\n'):'-'}\n\n📅 Deadline:\n${Utils.formatDate(b.deadline)}`}
  function printBrief(b){Utils.printDocument('Brief '+b.judul,`<h1 class="title">BRIEF KONTEN</h1><div class="date">${Utils.formatDate(b.tanggal)}</div><div class="section"><h3>Judul</h3><p><strong>${Utils.esc(b.judul)}</strong></p></div><div class="section"><h3>Tujuan</h3>${LongTextEditor.render(b.tujuan_konten||'-')}</div><div class="section"><h3>Detail Brief</h3>${LongTextEditor.render(b.detail_brief||'-')}</div><div class="section"><h3>Target Audience</h3><p>${Utils.esc([...(b.target_audience||[]),b.custom_audience].filter(Boolean).join(', ')||'-')}</p></div><div class="section"><h3>Rencana Produksi</h3><table><tr><th>Pilar</th><th>Format</th><th>Deadline</th><th>Status</th></tr><tr><td>${Utils.esc(b.konten_pilar)}</td><td>${Utils.esc(b.kategori_konten)}</td><td>${Utils.formatDate(b.deadline)}</td><td>${Utils.esc(b.status)}</td></tr></table></div><div class="section"><h3>Tim</h3><ul>${(b.jobdesk||[]).map(a=>`<li><strong>${Utils.esc(a.petugas)}</strong> — ${Utils.esc(a.jobdesk.join(', '))}</li>`).join('')}</ul></div><div class="section"><h3>Peralatan yang Dibawa</h3><ul>${briefEquipment(b).map(x=>`<li>${Utils.esc(x)}</li>`).join('')||'<li>-</li>'}</ul></div><div class="section"><h3>Target & Insight</h3><table><tr><th>Realistis</th><th>Optimis</th><th>Ambisius</th><th>Insight</th></tr><tr><td>${Utils.num(b.target_realistis)}</td><td>${Utils.num(b.target_optimis)}</td><td>${Utils.num(b.target_ambisius)}</td><td>${Utils.num(b.insight_reach)}</td></tr></table></div>`)}
  async function exportExcel(){try{const rows=[];let page=1,totalPages=1;do{const out=await API.call('getBriefPage',{page,limit:50,search:Utils.q('#briefSearch')?.value||'',date:Utils.q('#briefDate')?.value||'',status:Utils.q('#briefStatus')?.value||'',pillar:Utils.q('#briefPillar')?.value||'',category:Utils.q('#briefCategory')?.value||'',pic:Utils.q('#briefPic')?.value||'',archive:Utils.q('#briefArchive')?.value||'active',sort_key:sortKey,sort_dir:sortDir});rows.push(...(out.rows||[]));totalPages=out.total_pages||1;page++}while(page<=totalPages);const headers=['id','tanggal','judul','detail_brief','tujuan_konten','konten_pilar','kategori_konten','target_audience','custom_audience','hot_issue_id','target_realistis','target_optimis','target_ambisius','petugas','jobdesk','peralatan','deadline','status','approval_status','link_konten','insight_reach','hasil_performa','created_by'];Utils.exportXls('brief_konten.xls',{BRIEF:[headers,...rows.map(b=>headers.map(h=>typeof b[h]==='object'?JSON.stringify(b[h]):b[h]??''))]})}catch(e){Utils.toast(e.message,'error')}}
  async function del(id){const related=(Store.tasks||[]).filter(t=>String(t.brief_id)===String(id)),count=related.length;const message=count?`Hapus Brief ini? ${count} Tugas terkait yang sedang termuat juga akan dihapus otomatis. Semua Tugas terkait lain di server ikut dihapus.`:'Hapus Brief ini? Semua Tugas terkait akan ikut dihapus otomatis.';if(!confirm(message))return;const previous=JSON.parse(JSON.stringify(Store.briefById(id)||null)),relatedPrevious=JSON.parse(JSON.stringify(related));Store.briefs=(Store.briefs||[]).filter(x=>String(x.id)!==String(id));if(Array.isArray(Store.myBriefs))Store.myBriefs=Store.myBriefs.filter(x=>String(x.id)!==String(id));Store.tasks=(Store.tasks||[]).filter(t=>String(t.brief_id)!==String(id));if(Array.isArray(Store.myTasks))Store.myTasks=Store.myTasks.filter(t=>String(t.brief_id)!==String(id));Store.rebuildIndexes();Store.persistCache().catch(()=>{});Utils.toast(`Brief dihapus${count?` • ${count} Tugas ikut dihapus`:''} • sinkronisasi latar`,'success');refreshTable();API.backgroundWrite('deleteBrief',{id},{collection:'briefs',operation:'delete',route:'briefs',id,previous,related_previous:relatedPrevious,related_collection:'tasks',label:'Hapus Brief'})}
  function pageSlice(rows){const pages=Math.max(1,Math.ceil(rows.length/pageSize));pageIndex=Math.min(Math.max(1,pageIndex),pages);return rows.slice((pageIndex-1)*pageSize,pageIndex*pageSize)}
  function resultText(total){const from=total?(pageIndex-1)*pageSize+1:0,to=Math.min(total,pageIndex*pageSize);return `Menampilkan <strong>${from}–${to}</strong> dari ${total} brief`}
  function pagerHtml(total){const pages=Math.max(1,remote.totalPages||Math.ceil(total/pageSize));if(pages<=1)return `<div class="pagination-bar"><span class="pagination-info">${resultText(total)}</span></div>`;const nums=[];for(let p=Math.max(1,pageIndex-2);p<=Math.min(pages,pageIndex+2);p++)nums.push(`<button class="btn btn-sm ${p===pageIndex?'active':''}" data-brief-page="${p}">${p}</button>`);return `<div class="pagination-bar"><span class="pagination-info">Halaman ${pageIndex} dari ${pages}</span><div class="pagination-controls"><button class="btn btn-sm" data-brief-page="${Math.max(1,pageIndex-1)}" ${pageIndex<=1?'disabled':''}>‹</button>${nums.join('')}<button class="btn btn-sm" data-brief-page="${Math.min(pages,pageIndex+1)}" ${pageIndex>=pages?'disabled':''}>›</button></div></div>`}

async function archive(id,archived){
  if(!confirm(archived?'Arsipkan brief ini beserta tugas terkait?':'Pulihkan brief dan tugas terkait?'))return;
  const archiveReady=await Store.ensureCapability('archive_brief_task');
  if(!archiveReady){
    const v=String(Store.apiInfo?.version||'').trim();
    Utils.toast(v?`GS v${v} belum menyediakan capability arsip Brief + Tugas.`:'Capability arsip belum dapat diverifikasi. Periksa koneksi lalu coba lagi.','error');
    return;
  }
  const local=Store.briefById(id);if(!local)return;const previous=JSON.parse(JSON.stringify(local)),related=Store.tasksForBrief(id).map(x=>JSON.parse(JSON.stringify(x))),now=Utils.isoNow();
  const wasPending=!!local._sync_pending;local.archived=!!archived;local.archived_at=archived?now:'';local.archived_by=archived?(Auth.session?.user?.nama||''):'';local.updated_at=now;Store.tasksForBrief(id).forEach(t=>{t.archived=!!archived;t.archived_at=archived?now:'';t.archived_by=archived?(Auth.session?.user?.nama||''):''});Store.rebuildIndexes();Store.persistCache().catch(()=>{});Utils.toast(archived?(wasPending?'Brief diarsipkan • menunggu Brief tersimpan ke server':'Brief diarsipkan • sinkronisasi latar'):'Brief dipulihkan • sinkronisasi latar','success');refreshTable();if(location.hash==='#kanban')App.navigate('kanban',false);
  API.backgroundWrite('setBriefArchive',{id,archived},{collection:'briefs',operation:'field',route:'briefs',id,previous,related_previous:related,related_collection:'tasks',label:archived?'Arsip Brief':'Pulihkan Brief'});
  if(location.hash==='#calendar'){CalendarModule.refresh?.();const detail=Utils.q('.brief-detail');if(archived&&detail&&String(detail.dataset.briefId||'')===String(id))Utils.closeModal()}
  return true
}
  function refreshImmediate(){
    const box=Utils.q('#briefTable');if(!box||location.hash!=='#briefs')return;
    if(shouldUseRemote()){
      remote.rows=(remote.rows||[]).map(r=>Store.briefById(r.id)||r);
      box.innerHTML=table(remote.rows);bindSort();bindPager();return
    }
    const rows=sortRows(filtered());remote.total=rows.length;remote.totalPages=Math.max(1,Math.ceil(rows.length/pageSize));pageIndex=Math.min(Math.max(1,pageIndex),remote.totalPages);remote.rows=rows.slice((pageIndex-1)*pageSize,pageIndex*pageSize);remote.summary=briefSummaryData(rows);remote.loaded=true;
    box.innerHTML=table(remote.rows);const summary=Utils.q('#briefSummary');if(summary)summary.innerHTML=briefSummaryRemote(remote.summary);const pager=Utils.q('#briefPager');if(pager)pager.innerHTML=pagerHtml(remote.total);const count=Utils.q('#briefResultCount');if(count)count.innerHTML=resultText(remote.total);bindSort();bindPager();
  }
  async function refreshTable(){
    const box=Utils.q('#briefTable');if(!box)return;
    if(!Store.isModuleReady('briefs')){remote.loaded=false;box.innerHTML='<div class="card-pad"><div class="skeleton" style="height:100px"></div><div class="cell-sub" style="margin-top:10px">Menyiapkan indeks Brief dari cache/server...</div></div>';return}
    {
      const rows=sortRows(filtered());remote.total=rows.length;remote.totalPages=Math.max(1,Math.ceil(rows.length/pageSize));pageIndex=Math.min(Math.max(1,pageIndex),remote.totalPages);remote.rows=rows.slice((pageIndex-1)*pageSize,pageIndex*pageSize);remote.summary=briefSummaryData(rows);remote.loaded=true;
      box.innerHTML=table(remote.rows);const summary=Utils.q('#briefSummary');if(summary)summary.innerHTML=briefSummaryRemote(remote.summary);const pager=Utils.q('#briefPager');if(pager)pager.innerHTML=pagerHtml(remote.total);const count=Utils.q('#briefResultCount');if(count)count.innerHTML=resultText(remote.total);bindSort();bindPager();return
    }
    const seq=++remote.seq;remote.busy=true;box.innerHTML='<div class="card-pad"><div class="skeleton" style="height:100px"></div></div>';
    const payload={page:pageIndex,limit:pageSize,search:Utils.q('#briefSearch')?.value||'',date:Utils.q('#briefDate')?.value||'',status:Utils.q('#briefStatus')?.value||'',pillar:Utils.q('#briefPillar')?.value||'',category:Utils.q('#briefCategory')?.value||'',pic:Utils.q('#briefPic')?.value||'',archive:Utils.q('#briefArchive')?.value||'active',sort_key:sortKey,sort_dir:sortDir};
    try{
      const out=await API.call('getBriefPage',payload);
      if(seq!==remote.seq)return;
      remote.rows=out.rows||[];remote.total=Number(out.total)||0;remote.totalPages=Number(out.total_pages)||1;pageIndex=Number(out.page)||pageIndex;remote.summary=out.summary||null;remote.loaded=true;
      Store.mergeRows('briefs',remote.rows);
      box.innerHTML=table(remote.rows);
      const summary=Utils.q('#briefSummary');if(summary)summary.innerHTML=briefSummaryRemote(remote.summary);
      const pager=Utils.q('#briefPager');if(pager)pager.innerHTML=pagerHtml(remote.total);
      const count=Utils.q('#briefResultCount');if(count)count.innerHTML=resultText(remote.total);
      bindSort();bindPager()
    }catch(e){box.innerHTML=`<div class="empty"><div class="empty-icon">⚠️</div><strong>Brief gagal dimuat</strong><p>${Utils.esc(e.message)}</p></div>`}
    finally{remote.busy=false}
  }
  function bindPager(){Utils.qa('[data-brief-page]').forEach(btn=>btn.onclick=()=>{pageIndex=Number(btn.dataset.briefPage)||1;refreshTable()})}
  function bindSort(){Utils.qa('[data-brief-sort]').forEach(btn=>btn.onclick=()=>{const key=btn.dataset.briefSort;if(sortKey===key)sortDir=sortDir==='asc'?'desc':'asc';else{sortKey=key;sortDir=['tanggal','insight_reach'].includes(key)?'desc':'asc'}pageIndex=1;refreshTable()})}
  function bindFilters(){
    const search=Utils.q('#briefSearch');if(search)search.addEventListener('input',Utils.debounce(()=>{pageIndex=1;refreshTable()},350));
    ['briefDate','briefStatus','briefPillar','briefCategory','briefPic','briefArchive'].forEach(id=>{const el=Utils.q('#'+id);if(el)el.addEventListener('change',()=>{pageIndex=1;refreshTable()})});
    const size=Utils.q('#briefPageSize');if(size)size.onchange=()=>{pageSize=Number(size.value)||10;pageIndex=1;refreshTable()};
    const reset=Utils.q('#briefResetFilters');if(reset)reset.onclick=()=>{['briefSearch','briefDate','briefStatus','briefPillar','briefCategory','briefPic'].forEach(id=>{const el=Utils.q('#'+id);if(el)el.value=''});const ar=Utils.q('#briefArchive');if(ar)ar.value='active';if(size)size.value='10';pageIndex=1;pageSize=10;sortKey='tanggal';sortDir='desc';refreshTable()};
    bindSort();bindPager();refreshTable()
  }
  return {page,openForm,openById,view,viewCalendar,ensureFull,prefetch,waText,sendWhatsApp,printBrief,exportExcel,del,archive,bindFilters,reloadPage:refreshTable,refreshImmediate};
})();

/* ================================================================
   TASK MODULE
================================================================ */
const TaskModule = (() => {
  const canManage=()=>Auth.has('task.create');
  const detailInflight=new Map();
  let sortKey='created_at',sortDir='desc',pageIndex=1,pageSize=10;
  const remote={rows:[],total:0,totalPages:1,summary:null,loaded:false,busy:false,seq:0,userKey:''};
  const LOCAL_FAST_THRESHOLD=900;
  const shouldUseRemote=()=>false;
  function taskSummaryData(rows){return {total:rows.length,done:rows.filter(t=>String(t.status)==='Selesai').length,active:rows.filter(t=>String(t.status)!=='Selesai').length,today:rows.filter(t=>taskDeadlineInfo(t).className==='today').length,overdue:rows.filter(t=>taskDeadlineInfo(t).className==='overdue').length}}
  const linkedBrief=t=>t?._brief||(t?.brief_title?{id:t.brief_id,judul:t.brief_title}:t?.brief_id?Store.briefById(t.brief_id):null);
  const samePerson=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase();
  const visibleTasks=()=>Auth.has('task.view_all')?(Store.tasks||[]):Array.isArray(Store.myTasks)?Store.myTasks:(Store.tasks||[]).filter(t=>(t.petugas_id&&String(t.petugas_id)===String(Auth.session?.user?.id))||(!t.petugas_id&&samePerson(t.petugas,Auth.session?.user?.nama)));
  const taskLabel=t=>t?.brief_id&&t?.jobdesk?String(t.jobdesk):String(t?.judul_tugas||t?.jobdesk||'Tugas');
  const excerpt=(value,max=180)=>{const text=String(value||'').trim();return text.length>max?text.slice(0,max-1).trim()+'…':text};
  function taskTimestamp(t){
    const values=[t?.created_at,t?.updated_at,t?.deadline];
    for(const value of values){const ms=Date.parse(value||'');if(Number.isFinite(ms))return ms}
    const match=String(t?.id||'').match(/(\d{14})/);
    if(match){const x=match[1];return Date.parse(`${x.slice(0,4)}-${x.slice(4,6)}-${x.slice(6,8)}T${x.slice(8,10)}:${x.slice(10,12)}:${x.slice(12,14)}`)||0}
    return 0;
  }
  function sortValue(t,key){if(key==='created_at')return taskTimestamp(t);if(key==='deadline')return Utils.toDateKey(t.deadline);return String(t[key]??'').toLowerCase()}
  function sortRows(rows){return [...rows].sort((a,b)=>{const av=sortValue(a,sortKey),bv=sortValue(b,sortKey);if(av===bv)return 0;return (av>bv?1:-1)*(sortDir==='asc'?1:-1)})}
  function sortTh(label,key){const icon=sortKey===key?(sortDir==='asc'?'▲':'▼'):'↕';return `<button type="button" class="sort-btn" data-task-sort="${key}">${label}<span>${icon}</span></button>`}

  function filtered(){
    const q=(Utils.q('#taskSearch')?.value||'').toLowerCase(),status=Utils.q('#taskStatus')?.value||'',pri=Utils.q('#taskPriority')?.value||'',pic=Utils.q('#taskPic')?.value||'',archive=Utils.q('#taskArchive')?.value||'active';
    return visibleTasks().filter(t=>{const archived=!!t.archived,haystack=[t.id,t.judul_tugas,t.petugas,t.jobdesk,t.status,t.prioritas].join(' ').toLowerCase(),picMatch=!pic||(t.petugas_id&&String(t.petugas_id)===String(pic))||t.petugas===pic;return (archive==='all'||(archive==='archived'?archived:!archived))&&(!q||haystack.includes(q))&&(!status||t.status===status)&&(!pri||t.prioritas===pri)&&picMatch});
  }
  function taskDeadlineInfo(t){
    if(String(t?.status||'')==='Selesai')return {className:'done',label:'Selesai'};
    const key=Utils.toDateKey(t?.deadline);if(!key)return {className:'',label:'Deadline belum diisi'};
    const today=Utils.today();if(key<today)return {className:'overdue',label:'Terlambat'};if(key===today)return {className:'today',label:'Hari ini'};
    const days=Math.round((new Date(key+'T00:00:00')-new Date(today+'T00:00:00'))/86400000);return days<=3?{className:'soon',label:`${days} hari lagi`}:{className:'',label:`${days} hari lagi`};
  }
  function taskSummaryHtml(rows){const total=rows.length,done=rows.filter(t=>String(t.status)==='Selesai').length,active=rows.filter(t=>String(t.status)!=='Selesai').length,today=rows.filter(t=>taskDeadlineInfo(t).className==='today').length,overdue=rows.filter(t=>taskDeadlineInfo(t).className==='overdue').length;return `<div class="entity-summary-grid"><div class="entity-summary-card accent"><span>Total Tugas</span><strong>${total}</strong><small>Data sesuai filter aktif</small></div><div class="entity-summary-card"><span>Tugas Aktif</span><strong>${active}</strong><small>Belum berstatus selesai</small></div><div class="entity-summary-card success"><span>Selesai</span><strong>${done}</strong><small>Progres telah dituntaskan</small></div><div class="entity-summary-card ${today?'attention':''}"><span>Deadline Hari Ini</span><strong>${today}</strong><small>Perlu perhatian segera</small></div><div class="entity-summary-card ${overdue?'danger':''}"><span>Terlambat</span><strong>${overdue}</strong><small>Deadline lewat dan belum selesai</small></div></div>`}
  function taskSummaryRemote(s){s=s||{total:0,active:0,done:0,today:0,overdue:0};return `<div class="entity-summary-grid"><div class="entity-summary-card accent"><span>Total Tugas</span><strong>${s.total||0}</strong><small>Data sesuai filter aktif</small></div><div class="entity-summary-card"><span>Tugas Aktif</span><strong>${s.active||0}</strong><small>Belum berstatus selesai</small></div><div class="entity-summary-card success"><span>Selesai</span><strong>${s.done||0}</strong><small>Progres telah dituntaskan</small></div><div class="entity-summary-card ${(s.today||0)?'attention':''}"><span>Deadline Hari Ini</span><strong>${s.today||0}</strong><small>Perlu perhatian segera</small></div><div class="entity-summary-card ${(s.overdue||0)?'danger':''}"><span>Terlambat</span><strong>${s.overdue||0}</strong><small>Deadline lewat dan belum selesai</small></div></div>`}

  function page(){const userKey=String(Auth.session?.user?.id||Auth.session?.user?.username||'');if(remote.userKey!==userKey){Object.assign(remote,{rows:[],total:0,totalPages:1,summary:null,loaded:false,busy:false,userKey});pageIndex=1}if(Store.isModuleReady('tasks')){const localRows=sortRows(filtered());remote.total=localRows.length;remote.totalPages=Math.max(1,Math.ceil(localRows.length/pageSize));pageIndex=Math.min(Math.max(1,pageIndex),remote.totalPages);remote.rows=localRows.slice((pageIndex-1)*pageSize,pageIndex*pageSize);remote.summary=taskSummaryData(localRows);remote.loaded=true}const personal=!Auth.has('task.view_all'),owner=Auth.session?.user?.nama||'Pengguna';return `<div class="section-row"><div class="section-title"><h3>${personal?'Tugas Saya':'Manajemen Tugas'}</h3><p>${personal?`Menampilkan tugas aktif dan arsip milik ${Utils.esc(owner)}.`:'Cache-first aktif: daftar ringan disimpan di perangkat, server hanya mengirim perubahan.'}</p></div><div class="actions">${canManage()?'<button class="btn btn-primary" data-action="new-task">＋ Tugas Mandiri</button>':''}<button class="btn" data-action="export-task">⇩ Excel</button></div></div><div id="taskSummary">${remote.loaded?taskSummaryRemote(remote.summary):taskSummaryRemote()}</div><div class="card card-pad task-page-card"><div class="toolbar"><input id="taskSearch" class="input search-small" placeholder="Cari tugas, PIC, jobdesk, status, atau prioritas..."><select id="taskOrder" class="select"><option value="created_at:desc" ${sortKey==='created_at'&&sortDir==='desc'?'selected':''}>Urutan: Terbaru</option><option value="deadline:asc" ${sortKey==='deadline'&&sortDir==='asc'?'selected':''}>Deadline terdekat</option><option value="deadline:desc" ${sortKey==='deadline'&&sortDir==='desc'?'selected':''}>Deadline terjauh</option><option value="status:asc" ${sortKey==='status'&&sortDir==='asc'?'selected':''}>Status A–Z</option></select><select id="taskStatus" class="select"><option value="">Semua status</option>${Config.taskStatuses.map(x=>`<option>${x}</option>`).join('')}</select><select id="taskPriority" class="select"><option value="">Semua prioritas</option>${Config.priorities.map(x=>`<option>${x}</option>`).join('')}</select>${Auth.has('task.view_all')?`<select id="taskPic" class="select"><option value="">Semua PIC</option>${Store.accountOptions().map(a=>`<option value="${Utils.esc(a.id||a.nama)}">${Utils.esc(a.nama)}</option>`).join('')}</select>`:''}<select id="taskArchive" class="select"><option value="active">Tugas aktif</option><option value="archived">Arsip</option><option value="all">Semua tugas</option></select><select id="taskPageSize" class="select"><option value="10" ${pageSize===10?'selected':''}>10 / halaman</option><option value="25" ${pageSize===25?'selected':''}>25 / halaman</option><option value="50" ${pageSize===50?'selected':''}>50 / halaman</option></select></div><div id="taskTable">${remote.loaded?table(remote.rows):'<div class="card-pad"><div class="skeleton" style="height:120px"></div></div>'}</div><div id="taskPager">${remote.loaded?pagerHtml(remote.total):''}</div><div class="entity-table-meta"><span id="taskResultCount">${remote.loaded?resultText(remote.total):'Memuat tugas...'}</span><button type="button" class="btn btn-sm" id="taskResetFilters">Reset Filter</button></div></div>`}
  function table(rows){
    rows=sortRows(rows);if(!rows.length)return `<div class="empty"><div class="empty-icon">✅</div><strong>Belum ada tugas yang sesuai filter.</strong></div>`;
    const desktopRows=rows.map(t=>{const b=linkedBrief(t),due=taskDeadlineInfo(t),source=b?b.judul:'Tugas mandiri';return `<tr class="${t.archived?'archived-row':''}"><td><div class="task-title-main">${Utils.esc(taskLabel(t))}${t.archived?'<span class="archive-badge">ARSIP</span>':''}</div><span class="task-source"><strong>${b?'Brief':'Sumber'}:</strong> ${Utils.esc(source)} • ${Utils.esc(t.id||'')}</span></td><td><strong>${Utils.esc(t.petugas||'-')}</strong><div class="cell-sub">${Utils.esc(t.jobdesk||'-')}</div></td><td><strong>${Utils.formatDate(t.deadline)}</strong><div class="deadline-line"><span class="deadline-chip ${due.className}">${due.label}</span></div></td><td>${priority(t.prioritas||'Sedang')}</td><td>${Utils.statusBadge(t.status||'Belum mulai')}${statusAuditHtml(t)}</td><td><div class="cell-sub">${Utils.esc(excerpt(t.catatan||'Belum ada catatan.',100))}</div></td><td><div class="task-actions"><button class="btn btn-sm" title="Lihat detail tugas" data-action="view-task" data-id="${t.id}">👁 Detail</button><button class="btn btn-sm btn-icon" title="Salin tugas" data-action="copy-task" data-id="${t.id}">💬</button>${canEditTask(t)?`<button class="btn btn-sm btn-icon" title="Edit tugas" data-action="edit-task" data-id="${t.id}">✎</button><button class="btn btn-sm btn-icon" title="${t.archived?'Pulihkan':'Arsipkan'}" data-action="archive-task" data-id="${t.id}" data-archived="${!t.archived}">${t.archived?'↩':'📦'}</button>${t.archived&&Auth.has('task.edit_all')?`<button class="btn btn-sm btn-icon btn-danger" title="Hapus permanen" data-action="delete-task" data-id="${t.id}">🗑</button>`:''}`:''}</div></td></tr>`}).join('');
    const mobileCards=rows.map(t=>{const b=linkedBrief(t),due=taskDeadlineInfo(t);return `<article class="task-mobile-card ${t.archived?'archived':''}"><div class="task-mobile-head"><div class="task-mobile-title"><strong>${Utils.esc(taskLabel(t))}</strong><span>${Utils.esc(b?`Brief: ${b.judul}`:'Tugas mandiri')}</span></div><div class="task-mobile-badges">${priority(t.prioritas||'Sedang')}${Utils.statusBadge(t.status||'Belum mulai')}${statusAuditHtml(t,true)}</div></div><div class="task-mobile-meta"><div><span>PIC / Jobdesk</span><strong>${Utils.esc(t.petugas||'-')} • ${Utils.esc(t.jobdesk||'-')}</strong></div><div><span>Deadline</span><strong>${Utils.formatDate(t.deadline)}</strong><div class="deadline-line"><span class="deadline-chip ${due.className}">${due.label}</span></div></div></div>${t.catatan?`<div class="task-mobile-note">${LongTextEditor.render(t.catatan)}</div>`:''}<div class="task-mobile-actions"><button class="btn btn-sm btn-primary" data-action="view-task" data-id="${t.id}">👁 Detail Tugas</button><button class="btn btn-sm btn-icon" title="Salin tugas" data-action="copy-task" data-id="${t.id}">💬</button>${canEditTask(t)?`<button class="btn btn-sm btn-icon" title="Edit tugas" data-action="edit-task" data-id="${t.id}">✎</button><button class="btn btn-sm btn-icon" title="${t.archived?'Pulihkan':'Arsipkan'}" data-action="archive-task" data-id="${t.id}" data-archived="${!t.archived}">${t.archived?'↩':'📦'}</button>${t.archived&&Auth.has('task.edit_all')?`<button class="btn btn-sm btn-icon btn-danger" title="Hapus permanen" data-action="delete-task" data-id="${t.id}">🗑</button>`:''}`:''}</div></article>`}).join('');
    return `<div class="task-desktop-table"><div class="table-wrap"><table><thead><tr><th>${sortTh('Tugas','judul_tugas')}</th><th>${sortTh('PIC / Jobdesk','petugas')}</th><th>${sortTh('Deadline','deadline')}</th><th>${sortTh('Prioritas','prioritas')}</th><th>${sortTh('Status','status')}</th><th>Catatan</th><th>Aksi</th></tr></thead><tbody>${desktopRows}</tbody></table></div></div><div class="task-mobile-list">${mobileCards}</div>`
  }
  function priority(p){const c=p==='Urgent'?'red':p==='Tinggi'?'orange':p==='Sedang'?'blue':'gray';return `<span class="badge badge-${c}">${Utils.esc(p)}</span>`}
  function canEditTask(t){return Auth.has('task.edit_all')||(Auth.has('task.edit_own')&&((t.petugas_id&&String(t.petugas_id)===String(Auth.session.user.id))||(!t.petugas_id&&samePerson(t.petugas,Auth.session.user.nama))))}
  async function ensureFull(id,{silent=false}={}){
    const key=String(id||'');let t=Store.taskById(id);if(t&&!t._lite)return t;
    let work=detailInflight.get(key);
    if(!work){
      work=(async()=>{
        let current=Store.taskById(id);if(current&&!current._lite)return current;
        try{const cached=await ClientCache.getDetail('task',id),rec=cached?.record;if(rec?.id&&(!current?.updated_at||String(rec.updated_at||'')===String(current.updated_at||''))){rec._lite=false;Store.mergeRows('tasks',[rec]);return Store.taskById(id)}}catch{}
        const out=await API.call('getTaskDetail',{id},{skipQueue:true}),full=out?.record||out;if(full?.id){full._lite=false;Store.mergeRows('tasks',[full]);ClientCache.setDetail('task',id,full).catch(()=>{});return Store.taskById(id)}
        return current||null;
      })();
      detailInflight.set(key,work);
      work.finally(()=>{if(detailInflight.get(key)===work)detailInflight.delete(key)}).catch(()=>{});
    }
    try{return await work}catch(e){if(!silent)Utils.toast('Detail Tugas gagal dimuat: '+e.message,'error');return Store.taskById(id)||t||null}
  }
  function prefetch(id){return ensureFull(id,{silent:true})}
  async function openById(id){let t=Store.taskById(id);if(!t)return Utils.toast('Tugas tidak ditemukan.','error');if(!t._lite)return openForm(t);Utils.modal('Edit Tugas',`<div class="brief-detail-hero"><div class="brief-detail-icon">✓</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.esc(t.id||'TUGAS')}</div><h2>${Utils.esc(t.judul_tugas||'Tugas')}</h2><div class="cell-sub">Menyiapkan detail tanpa menahan halaman…</div></div></div>`,`<button class="btn" data-close-modal>Batal</button>`,'small');t=await ensureFull(id);if(t)await openForm(t)}
  async function viewFull(id){
    const t=await ensureFull(id);if(!t)return Utils.toast('Tugas tidak ditemukan atau bukan milik akun ini','error');
    const b=linkedBrief(t),pillar=b?Config.resolvePillar(b.konten_pilar):'Tugas Mandiri',pillarColor=b?Config.getPillarColor(pillar):'#831843',pillarText=b?Config.getPillarTextColor(pillar):'#ffffff';
    const audience=b?[...(Array.isArray(b.target_audience)?b.target_audience:[]),...(b.custom_audience?[b.custom_audience]:[])].filter(Boolean):[];
    const briefHtml=b?`<section class="brief-detail-panel"><h3>📝 Detail Brief Lengkap</h3><div class="brief-detail-copy">${LongTextEditor.render(b.detail_brief||'Detail brief belum diisi.')}</div><hr class="brief-detail-divider"><h3>🎯 Tujuan Konten</h3><div class="brief-detail-copy">${LongTextEditor.render(b.tujuan_konten||'-')}</div>${audience.length?`<hr class="brief-detail-divider"><h3>👥 Target Audience</h3><div class="brief-chip-list">${audience.map(a=>`<span class="brief-info-chip">${Utils.esc(a)}</span>`).join('')}</div>`:''}</section>`:`<div class="task-brief-empty">Tugas ini dibuat secara mandiri dan tidak memiliki detail brief.</div>`;
    const briefMeta=b?`<section class="brief-detail-panel"><h3>🗂️ Brief Terkait</h3><div class="task-detail-note" style="border-left:4px solid ${pillarColor}"><strong>${Utils.esc(b.judul||'-')}</strong><p>${Utils.esc(b.konten_pilar||'-')} • ${Utils.esc(b.kategori_konten||'-')}<br>Tanggal tayang: ${Utils.formatDate(b.tanggal)}<br>Status: ${Utils.esc(b.status||'-')} / ${Utils.esc(b.approval_status||'-')}</p></div>${b.link_konten?`<div class="brief-link-box" style="margin-top:10px"><div><span>Link publikasi</span><strong>${Utils.esc(b.link_konten)}</strong></div><button class="btn btn-sm" data-action="open-link" data-url="${Utils.esc(b.link_konten)}">Buka ↗</button></div>`:''}</section>`:'';
    const body=`<div class="brief-detail"><div class="brief-detail-hero" style="--brief-pillar:${pillarColor}"><div class="brief-detail-icon" style="background:${pillarColor};color:${pillarText}">✓</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.esc(t.id||'TUGAS')} • ${b?'Terhubung ke '+b.id:'Tugas mandiri'}</div><h2>${Utils.esc(t.judul_tugas||'Tanpa judul')}</h2><div class="brief-detail-status">${Utils.statusBadge(t.status||'Belum mulai')} ${priority(t.prioritas||'Sedang')}${statusAuditHtml(t)}</div></div><span class="brief-pillar-chip" style="background:${pillarColor};color:${pillarText}">${Utils.esc(pillar)}</span></div><div class="brief-meta-grid"><div class="brief-meta-item"><span class="brief-meta-icon">👤</span><div><span>Petugas</span><strong>${Utils.esc(t.petugas||'-')}</strong></div></div><div class="brief-meta-item"><span class="brief-meta-icon">🧩</span><div><span>Jobdesk</span><strong>${Utils.esc(t.jobdesk||'-')}</strong></div></div><div class="brief-meta-item"><span class="brief-meta-icon">⏰</span><div><span>Deadline</span><strong>${Utils.formatDate(t.deadline)}</strong></div></div><div class="brief-meta-item"><span class="brief-meta-icon">✍️</span><div><span>Dibuat oleh</span><strong>${Utils.esc(t.created_by||'-')}</strong></div></div></div><div class="brief-detail-layout"><div class="brief-detail-stack"><section class="brief-detail-panel"><h3>📌 Catatan Tugas</h3><div class="brief-detail-copy">${LongTextEditor.render(t.catatan||'Belum ada catatan tugas.')}</div></section>${briefHtml}</div><div class="brief-detail-stack">${briefMeta}<section class="brief-detail-panel"><h3>ℹ️ Hubungan Data</h3><p class="brief-detail-copy">${b?'Perubahan judul, deadline, petugas, dan jobdesk pada brief akan disinkronkan ke tugas terkait sesuai aturan aplikasi.':'Tugas mandiri tidak mengikuti perubahan brief.'}</p></section></div></div></div>`;
    const foot=`<button class="btn" data-close-modal>Tutup</button><button class="btn btn-soft" data-action="copy-task" data-id="${t.id}">💬 Salin Tugas</button>${canEditTask(t)?`<button class="btn btn-primary" data-action="edit-task" data-id="${t.id}">Edit Tugas</button>`:''}`;
    Utils.modal('Detail Tugas',body,foot,'wide');
  }
  function view(id){const t=Store.taskById(id);if(!t)return Utils.toast('Tugas tidak ditemukan atau bukan milik akun ini','error');if(!t._lite)return viewFull(id);const due=taskDeadlineInfo(t);Utils.modal('Detail Tugas',`<div class="brief-detail"><div class="brief-detail-hero"><div class="brief-detail-icon">✓</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.esc(t.id||'TUGAS')}</div><h2>${Utils.esc(t.judul_tugas||'Tanpa judul')}</h2><div class="brief-detail-status">${Utils.statusBadge(t.status||'Belum mulai')} ${priority(t.prioritas||'Sedang')}${statusAuditHtml(t)}</div></div></div><div class="brief-meta-grid"><div class="brief-meta-item"><span class="brief-meta-icon">👤</span><div><span>Petugas</span><strong>${Utils.esc(t.petugas||'-')}</strong></div></div><div class="brief-meta-item"><span class="brief-meta-icon">⏰</span><div><span>Deadline</span><strong>${Utils.formatDate(t.deadline)}</strong><small>${Utils.esc(due.label)}</small></div></div></div><div class="brief-detail-panel"><strong>Data utama langsung dari cache.</strong><p class="brief-detail-copy">Catatan dan detail lengkap sedang dilengkapi di belakang layar.</p></div></div>`,`<button class="btn" data-close-modal>Tutup</button>${canEditTask(t)?`<button class="btn btn-primary" data-action="edit-task" data-id="${t.id}">Edit Tugas</button>`:''}`,'wide');prefetch(id).then(full=>{if(full&&Utils.q('.modal-overlay'))viewFull(id)}).catch(()=>{})}
  async function openForm(t={}){if(!await EditorReferences.prepare())return;const own=Store.accountById(Auth.session.user.id)||Auth.session.user,accounts=Auth.has('task.edit_all')?Store.accountOptions():[own].filter(StaffRoster.isActive),person=Store.accountById(t.petugas_id)||Store.accountByName(t.petugas),selected=String(t.petugas_id||person?.id||Auth.session.user.id||''),retained=!!t.id&&!!(t.petugas_id||t.petugas)&&(!person||!StaffRoster.isActive(person)),historicalName=t.petugas||person?.nama||'';Utils.modal(t.id?'Edit Tugas':'Buat Tugas Mandiri',`<form id="taskForm"><input type="hidden" name="id" value="${Utils.esc(t.id||'')}"><input type="hidden" name="brief_id" value="${Utils.esc(t.brief_id||'')}"><div class="form-grid"><div class="form-group full"><label>Judul Tugas *</label><input class="input" name="judul_tugas" required value="${Utils.esc(t.judul_tugas||'')}"></div><div class="form-group"><label>Petugas *</label><select class="select" name="petugas_id" ${retained?'':'required'} data-original-person-id="${Utils.esc(t.petugas_id||person?.id||'')}" data-original-person-name="${Utils.esc(historicalName)}" data-retained-person-id="${retained?Utils.esc(t.petugas_id||person?.id||''):''}" data-retained-person-name="${retained?Utils.esc(historicalName):''}">${retained?'<option value="">Pertahankan penugasan sebelumnya</option>':!accounts.length?'<option value="">Tidak ada staf aktif</option>':''}${accounts.map(a=>`<option value="${Utils.esc(a.id||a.nama)}" data-name="${Utils.esc(a.nama)}" ${String(a.id||a.nama)===selected?'selected':''}>${Utils.esc(a.nama)}${a.role?` • ${Utils.esc(a.role)}`:''}</option>`).join('')}</select><div class="account-id-note">${retained?`Penugasan sebelumnya: ${Utils.esc(historicalName)}. Pilih staf aktif untuk mengganti.`:'Penugasan tersimpan dengan ID akun.'}</div></div><div class="form-group"><label>Jobdesk</label><select class="select" name="jobdesk">${Config.jobs.map(j=>`<option ${j===t.jobdesk?'selected':''}>${j}</option>`).join('')}</select></div><div class="form-group"><label>Deadline *</label><input class="input" type="date" name="deadline" required value="${Utils.esc(Utils.toDateKey(t.deadline)||Utils.today())}"></div><div class="form-group"><label>Prioritas</label><select class="select" name="prioritas">${Config.priorities.map(x=>`<option ${x===(t.prioritas||'Sedang')?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group"><label>Status</label><select class="select" name="status">${Config.taskStatuses.map(x=>`<option ${x===(t.status||'Belum mulai')?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group full"><label>Catatan</label><textarea data-text-editor class="textarea" name="catatan">${Utils.esc(t.catatan||'')}</textarea></div></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveTask">Simpan</button>`);const f=Utils.q('#taskForm');f._draftController=FormDraft.attach(f,{entity:'task',recordId:t.id||'new'});Utils.q('#saveTask').onclick=saveForm}
  async function saveForm(){const f=Utils.q('#taskForm');if(!f.reportValidity())return;const btn=Utils.q('#saveTask');if(btn.disabled)return;btn.disabled=true;const d=Utils.formData(f),sel=f.elements.petugas_id,acc=Store.accountById(d.petugas_id),opt=sel.selectedOptions?.[0],old=Store.tasks.find(x=>x.id===d.id),previous=old?JSON.parse(JSON.stringify(old)):null,now=Utils.isoNow();d.id=d.id||Utils.id('TSK');if(!d.petugas_id&&sel.dataset.retainedPersonId)d.petugas_id=sel.dataset.retainedPersonId;d.petugas=acc?.nama||opt?.dataset?.name||sel.dataset.retainedPersonName||Auth.session.user.nama;d.created_by=old?.created_by||Auth.session.user.nama;d.created_at=old?.created_at||now;d.updated_at=now;d._expected_updated_at=old?.updated_at||'';
    if(old&&String(old.status||'')!==String(d.status||'')){d.status_updated_by=Auth.session?.user?.nama||'';d.status_updated_by_id=Auth.session?.user?.id||'';d.status_updated_at=now}
    const local={...d,_sync_pending:true};delete local._expected_updated_at;Store.mergeRows('tasks',[local]);if(Array.isArray(Store.myTasks)){Store.myTasks=Store.myTasks.filter(x=>String(x.id)!==String(local.id));const own=(local.petugas_id&&String(local.petugas_id)===String(Auth.session.user.id))||String(local.petugas||'').trim().toLowerCase()===String(Auth.session.user.nama||'').trim().toLowerCase();if(own)Store.myTasks.unshift(local)}Store.markDirty('tasks');Store.rebuildIndexes();Store.persistCache('tasks').catch(()=>{});const accepted=await API.backgroundWrite('saveTask',{record:d},{collection:'tasks',operation:'save',route:'tasks',id:d.id,previous,label:'Simpan Tugas'});if(!accepted?.queued){btn.disabled=false;Utils.toast(accepted?.error||'Antrean Tugas tidak dapat disimpan.','error');return}f._draftController?.clear();Utils.closeModal();Utils.toast('Tugas diterapkan • menunggu sinkronisasi','success');refreshTable()}
  function waText(t){const b=linkedBrief(t);return `✅ *DETAIL TUGAS*\n\n📌 *Tugas:*\n${t.judul_tugas}\n\n👤 *PIC:*\n${t.petugas}\n\n🎯 *Jobdesk:*\n${t.jobdesk||'-'}\n\n⏰ *Deadline:*\n${Utils.formatDate(t.deadline)}\n\n📊 *Status:*\n${t.status}\n\n🗒️ *Catatan:*\n${t.catatan||'-'}${b?`\n\n🗂️ *Brief:*\n${b.judul}\n\n📝 *Detail Brief:*\n${b.detail_brief||'-'}\n\n🎯 *Tujuan Konten:*\n${b.tujuan_konten||'-'}`:''}`}
  async function del(id){if(!confirm('Hapus tugas ini?'))return;const previous=JSON.parse(JSON.stringify(Store.taskById(id)||null));Store.tasks=(Store.tasks||[]).filter(x=>String(x.id)!==String(id));if(Array.isArray(Store.myTasks))Store.myTasks=Store.myTasks.filter(x=>String(x.id)!==String(id));Store.rebuildIndexes();Store.persistCache().catch(()=>{});Utils.toast('Tugas dihapus • sinkronisasi latar','success');refreshTable();API.backgroundWrite('deleteTask',{id},{collection:'tasks',operation:'delete',route:'tasks',id,previous,label:'Hapus Tugas'})}
  async function exportExcel(){try{const rows=[];let page=1,totalPages=1;do{const out=await API.call('getTaskPage',{page,limit:50,search:Utils.q('#taskSearch')?.value||'',status:Utils.q('#taskStatus')?.value||'',priority:Utils.q('#taskPriority')?.value||'',pic:Utils.q('#taskPic')?.value||'',archive:Utils.q('#taskArchive')?.value||'active',sort_key:sortKey,sort_dir:sortDir});rows.push(...(out.rows||[]));totalPages=out.total_pages||1;page++}while(page<=totalPages);const headers=['id','brief_id','judul_tugas','petugas','jobdesk','deadline','prioritas','status','catatan','created_by'];Utils.exportXls('tugas_konten.xls',{TUGAS:[headers,...rows.map(t=>headers.map(h=>t[h]??''))]})}catch(e){Utils.toast(e.message,'error')}}
  function pageSlice(rows){const pages=Math.max(1,Math.ceil(rows.length/pageSize));pageIndex=Math.min(Math.max(1,pageIndex),pages);return rows.slice((pageIndex-1)*pageSize,pageIndex*pageSize)}
  function resultText(total){const from=total?(pageIndex-1)*pageSize+1:0,to=Math.min(total,pageIndex*pageSize);return `Menampilkan <strong>${from}–${to}</strong> dari ${total} tugas`}
  function pagerHtml(total){const pages=Math.max(1,remote.totalPages||Math.ceil(total/pageSize));if(pages<=1)return `<div class="pagination-bar"><span class="pagination-info">${resultText(total)}</span></div>`;const nums=[];for(let p=Math.max(1,pageIndex-2);p<=Math.min(pages,pageIndex+2);p++)nums.push(`<button class="btn btn-sm ${p===pageIndex?'active':''}" data-task-page="${p}">${p}</button>`);return `<div class="pagination-bar"><span class="pagination-info">Halaman ${pageIndex} dari ${pages}</span><div class="pagination-controls"><button class="btn btn-sm" data-task-page="${Math.max(1,pageIndex-1)}" ${pageIndex<=1?'disabled':''}>‹</button>${nums.join('')}<button class="btn btn-sm" data-task-page="${Math.min(pages,pageIndex+1)}" ${pageIndex>=pages?'disabled':''}>›</button></div></div>`}
  async function archive(id,archived){if(!confirm(archived?'Arsipkan tugas ini?':'Pulihkan tugas ini?'))return;const local=Store.taskById(id);if(!local)return;const previous=JSON.parse(JSON.stringify(local)),now=Utils.isoNow();local.archived=!!archived;local.archived_at=archived?now:'';local.archived_by=archived?(Auth.session?.user?.nama||''):'';local.updated_at=now;Store.rebuildIndexes();Store.persistCache().catch(()=>{});Utils.toast(archived?'Tugas diarsipkan • sinkronisasi latar':'Tugas dipulihkan • sinkronisasi latar','success');refreshTable();API.backgroundWrite('setTaskArchive',{id,archived},{collection:'tasks',operation:'field',route:'tasks',id,previous,label:archived?'Arsip Tugas':'Pulihkan Tugas'})}
  async function refreshTable(){
    const box=Utils.q('#taskTable');if(!box)return;
    if(!Store.isModuleReady('tasks')){remote.loaded=false;box.innerHTML='<div class="card-pad"><div class="skeleton" style="height:100px"></div><div class="cell-sub" style="margin-top:10px">Menyiapkan indeks Tugas dari cache/server...</div></div>';return}
    {
      const rows=sortRows(filtered());remote.total=rows.length;remote.totalPages=Math.max(1,Math.ceil(rows.length/pageSize));pageIndex=Math.min(Math.max(1,pageIndex),remote.totalPages);remote.rows=rows.slice((pageIndex-1)*pageSize,pageIndex*pageSize);remote.summary=taskSummaryData(rows);remote.loaded=true;
      box.innerHTML=table(remote.rows);const summary=Utils.q('#taskSummary');if(summary)summary.innerHTML=taskSummaryRemote(remote.summary);const pager=Utils.q('#taskPager');if(pager)pager.innerHTML=pagerHtml(remote.total);const count=Utils.q('#taskResultCount');if(count)count.innerHTML=resultText(remote.total);bindSort();bindPager();return
    }
    const seq=++remote.seq;remote.busy=true;box.innerHTML='<div class="card-pad"><div class="skeleton" style="height:100px"></div></div>';
    const payload={page:pageIndex,limit:pageSize,search:Utils.q('#taskSearch')?.value||'',status:Utils.q('#taskStatus')?.value||'',priority:Utils.q('#taskPriority')?.value||'',pic:Utils.q('#taskPic')?.value||'',archive:Utils.q('#taskArchive')?.value||'active',sort_key:sortKey,sort_dir:sortDir};
    try{const out=await API.call('getTaskPage',payload);if(seq!==remote.seq)return;remote.rows=out.rows||[];remote.total=Number(out.total)||0;remote.totalPages=Number(out.total_pages)||1;pageIndex=Number(out.page)||pageIndex;remote.summary=out.summary||null;remote.loaded=true;Store.mergeRows('tasks',remote.rows);box.innerHTML=table(remote.rows);const summary=Utils.q('#taskSummary');if(summary)summary.innerHTML=taskSummaryRemote(remote.summary);const pager=Utils.q('#taskPager');if(pager)pager.innerHTML=pagerHtml(remote.total);const count=Utils.q('#taskResultCount');if(count)count.innerHTML=resultText(remote.total);bindSort();bindPager()}catch(e){box.innerHTML=`<div class="empty"><div class="empty-icon">⚠️</div><strong>Tugas gagal dimuat</strong><p>${Utils.esc(e.message)}</p></div>`}finally{remote.busy=false}
  }
  function bindPager(){Utils.qa('[data-task-page]').forEach(btn=>btn.onclick=()=>{pageIndex=Number(btn.dataset.taskPage)||1;refreshTable()})}
  function bindSort(){Utils.qa('[data-task-sort]').forEach(btn=>btn.onclick=()=>{const key=btn.dataset.taskSort;if(sortKey===key)sortDir=sortDir==='asc'?'desc':'asc';else{sortKey=key;sortDir=key==='deadline'?'asc':'desc'}pageIndex=1;refreshTable()})}
  function bindFilters(){
    const search=Utils.q('#taskSearch');if(search)search.addEventListener('input',Utils.debounce(()=>{pageIndex=1;refreshTable()},350));
    ['taskStatus','taskPriority','taskPic','taskArchive'].forEach(id=>{const el=Utils.q('#'+id);if(el)el.addEventListener('change',()=>{pageIndex=1;refreshTable()})});
    const order=Utils.q('#taskOrder');if(order)order.onchange=()=>{const [key,dir]=String(order.value||'created_at:desc').split(':');sortKey=key;sortDir=dir;pageIndex=1;refreshTable()};
    const size=Utils.q('#taskPageSize');if(size)size.onchange=()=>{pageSize=Number(size.value)||10;pageIndex=1;refreshTable()};
    const reset=Utils.q('#taskResetFilters');if(reset)reset.onclick=()=>{['taskSearch','taskStatus','taskPriority','taskPic'].forEach(id=>{const el=Utils.q('#'+id);if(el)el.value=''});const ar=Utils.q('#taskArchive');if(ar)ar.value='active';if(order)order.value='created_at:desc';if(size)size.value='10';pageIndex=1;pageSize=10;sortKey='created_at';sortDir='desc';refreshTable()};
    bindSort();bindPager();refreshTable()
  }
  return {page,openForm,openById,view,ensureFull,prefetch,waText,del,archive,exportExcel,bindFilters,visibleRows:visibleTasks,reloadPage:refreshTable};
})()

/* ================================================================
   KANBAN MODULE
================================================================ */
const Kanban = (() => {
  const INSIGHT_KEY='mwg_kanban_insight_mode',INSIGHT_LIMIT=6,VALID_INSIGHT_MODES=['hidden','latest','all'];
  const savedInsightMode=()=>{const value=localStorage.getItem(INSIGHT_KEY)||'hidden';return VALID_INSIGHT_MODES.includes(value)?value:'hidden'};
  let filters={pillar:'',pic:'',category:'',insightMode:savedInsightMode()};
  function page(){return `<div class="section-row"><div class="section-title"><h3>Kanban Brief</h3><p>Geser kartu untuk memperbarui status otomatis. Brief berstatus Insight diringkas agar papan tetap pendek.</p></div></div><div class="toolbar"><select id="kanbanPillar" class="select"><option value="">Semua pilar</option>${Config.pillars.map(x=>`<option>${x}</option>`).join('')}</select><select id="kanbanPic" class="select"><option value="">Semua petugas</option>${Store.staffNames().map(x=>`<option>${Utils.esc(x)}</option>`).join('')}</select><select id="kanbanCategory" class="select"><option value="">Semua kategori</option>${Config.categories.map(x=>`<option>${x}</option>`).join('')}</select><select id="kanbanInsightMode" class="select" title="Atur tampilan brief yang sudah selesai"><option value="hidden" ${filters.insightMode==='hidden'?'selected':''}>Insight: Sembunyikan kartu</option><option value="latest" ${filters.insightMode==='latest'?'selected':''}>Insight: 6 terbaru</option><option value="all" ${filters.insightMode==='all'?'selected':''}>Insight: Tampilkan semua</option></select></div><div id="kanbanBoard">${board()}</div>`}
  function filteredRows(){return Store.briefs.filter(b=>!b.archived&&(!filters.pillar||b.konten_pilar===filters.pillar)&&(!filters.pic||(b.petugas||[]).includes(filters.pic))&&(!filters.category||b.kategori_konten===filters.category))}
  function newestFirst(a,b){const av=Date.parse(a.updated_at||a.tanggal||a.created_at||'')||0,bv=Date.parse(b.updated_at||b.tanggal||b.created_at||'')||0;return bv-av}
  function insightColumn(allInsight){
    const mode=filters.insightMode,total=allInsight.length;
    if(mode==='hidden')return `<div class="kanban-col drop-zone insight-collapsed" data-status="Insight"><div class="kanban-head"><span>Insight</span><span class="badge">${total}</span></div><div class="kanban-cards"><div class="kanban-insight-drop"><div><strong>${total} brief selesai</strong>Kartu disembunyikan. Seret brief ke area ini untuk memindahkannya ke Insight.</div></div></div></div>`;
    const shown=(mode==='latest'?allInsight.slice().sort(newestFirst).slice(0,INSIGHT_LIMIT):allInsight),hidden=Math.max(0,total-shown.length);
    return `<div class="kanban-col drop-zone" data-status="Insight"><div class="kanban-head"><span>Insight</span><span class="badge">${mode==='latest'?shown.length+'/'+total:total}</span></div><div class="kanban-cards">${shown.map(card).join('')}${hidden?`<div class="kanban-more-note">${hidden} brief Insight lama disembunyikan. Pilih “Tampilkan semua” untuk melihatnya.</div>`:''}</div></div>`
  }
  function board(){const rows=filteredRows(),insight=rows.filter(b=>b.status==='Insight'),normalStatuses=Config.briefStatuses.filter(s=>s!=='Insight');const modeLabel={hidden:'disembunyikan',latest:'dibatasi 6 terbaru',all:'ditampilkan semua'}[filters.insightMode];return `<div class="kanban-insight-info"><span><strong>${insight.length} brief berada di Insight</strong> • Saat ini kartu ${modeLabel}. Preferensi tersimpan di perangkat ini.</span><span class="badge badge-purple">Insight = tahap selesai</span></div><div class="kanban">${normalStatuses.map(s=>{const items=rows.filter(b=>b.status===s);return `<div class="kanban-col drop-zone" data-status="${s}"><div class="kanban-head"><span>${s}</span><span class="badge">${items.length}</span></div><div class="kanban-cards">${items.map(card).join('')}</div></div>`}).join('')}${insightColumn(insight)}</div>`}
  function card(b){return `<div class="kanban-card" draggable="${Auth.has('brief.edit')}" data-id="${b.id}"><h4>${Utils.esc(b.judul)}</h4><p>${Utils.formatDate(b.tanggal)} • ${Utils.esc(b.kategori_konten)}</p><div class="kanban-meta"><span><span class="dot" style="background:${Config.getPillarColor(b.konten_pilar)}"></span> <small>${Utils.esc(b.konten_pilar)}</small></span><span class="badge badge-gray">${Utils.esc((b.petugas||[])[0]||'-')}</span></div>${statusAuditHtml(b,true)}${Auth.has('brief.archive')?`<div class="kanban-card-tools"><button type="button" class="btn btn-sm archive-kanban-btn" data-action="archive-brief" data-id="${b.id}" data-archived="true" title="Arsipkan brief">📦 Arsip</button></div>`:''}</div>`}
  function rerender(){const box=Utils.q('#kanbanBoard');if(box){box.innerHTML=board();bindDnD()}}
  function bind(){['kanbanPillar','kanbanPic','kanbanCategory'].forEach(id=>{const el=Utils.q('#'+id);if(el)el.onchange=e=>{filters[id.replace('kanban','').toLowerCase()]=e.target.value;rerender()}});const insight=Utils.q('#kanbanInsightMode');if(insight)insight.onchange=e=>{filters.insightMode=VALID_INSIGHT_MODES.includes(e.target.value)?e.target.value:'hidden';localStorage.setItem(INSIGHT_KEY,filters.insightMode);rerender()};bindDnD()}
  function bindDnD(){Utils.qa('.kanban-card').forEach(c=>{c.onclick=e=>{if(e.target.closest('[data-action]'))return;BriefModule.view(c.dataset.id)};c.ondragstart=e=>{if(e.target.closest('[data-action]')){e.preventDefault();return}e.dataTransfer.setData('text/plain',c.dataset.id);c.classList.add('dragging')};c.ondragend=()=>c.classList.remove('dragging')});Utils.qa('.drop-zone').forEach(z=>{z.ondragover=e=>{e.preventDefault();z.classList.add('drag-over')};z.ondragleave=()=>z.classList.remove('drag-over');z.ondrop=e=>{e.preventDefault();z.classList.remove('drag-over');if(!Auth.has('brief.edit'))return;const id=e.dataTransfer.getData('text/plain'),status=z.dataset.status,b=Store.briefById(id);if(!b||b.status===status)return;if(!confirm(`Ubah status Brief menjadi ${status}? Perubahan langsung tampil dan disinkronkan di belakang.`))return;const previous=JSON.parse(JSON.stringify(b)),oldStatus=b.status;b.status=status;stampLocalStatusAudit(b,oldStatus,status);b.updated_at=Utils.isoNow();rerender();Store.persistCache().catch(()=>{});Utils.toast(status==='Insight'?'Brief selesai dan dipindahkan ke Insight':'Status brief diperbarui • sinkronisasi latar','success');API.backgroundWrite('updateBriefField',{id,field:'status',value:status},{collection:'briefs',operation:'field',route:'kanban',id,previous,label:'Update Kanban'})}})}
  return {page,bind};
})();

/* ================================================================
   CALENDAR MODULE
================================================================ */

/* CALENDAR EXPORT v1.31.3 — report styling follows the website pillar palette. */
const SimpleCalendarExport = (() => {
 const dateKey=v=>Utils.toDateKey(v);
 const dayAfter=key=>{const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+1);return Utils.dateKey(d)};
 const chunkEnd=key=>{const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+41);return Utils.dateKey(d)};
 const validDate=key=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(key))return false;const d=new Date(key+'T12:00:00');return !isNaN(d.getTime())&&Utils.dateKey(d)===key};
 async function getRows(start,end,field){
  const found=new Map();
  for(let from=start;from<=end;){
   const to=chunkEnd(from)<end?chunkEnd(from):end;
   const result=await API.call('getCalendarWindowV123',{from,to},{skipQueue:true});
   if(!result||!Array.isArray(result.briefs))throw new Error('Data kalender tidak lengkap. Coba ekspor kembali.');
   for(const b of result.briefs){if(b?.id&&!b.archived&&String(b.approval_status||'').trim().toLowerCase()!=='batal')found.set(String(b.id),b)}
   from=dayAfter(to);
  }
  return [...found.values()].filter(b=>{const key=dateKey(b[field]);return key&&key>=start&&key<=end}).sort((a,b)=>dateKey(a[field]).localeCompare(dateKey(b[field]))||String(a.judul||'').localeCompare(String(b.judul||''),'id'));
 }
 const xml=v=>String(v??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
 const pillarOf=b=>Config.resolvePillar(b.konten_pilar);
 function exportExcel(rows,start,end,field,includeBrief){
  const label=field==='deadline'?'Deadline Brief':'Tanggal Tayang',period=`${Utils.formatDate(start)} – ${Utils.formatDate(end)}`;
  const pillars=[...new Set(rows.map(pillarOf))],styleIds=new Map(pillars.map((p,i)=>[p,'P'+i]));
  const style=(id,fill,font,bold=false,center=false,wrap=false)=>`<Style ss:ID="${id}"><Alignment ss:Vertical="Center" ss:Horizontal="${center?'Center':'Left'}" ss:WrapText="${wrap?'1':'0'}"/><Font ss:FontName="Calibri" ss:Size="11" ss:Color="${font}" ss:Bold="${bold?'1':'0'}"/><Interior ss:Color="${fill}" ss:Pattern="Solid"/></Style>`;
  const styles=[style('Title','#831843','#FFFFFF',true),style('Sub','#FDF2F8','#831843',true),style('Meta','#F8FAFC','#334155'),style('Head','#4A1028','#FFFFFF',true),style('Odd','#FFFFFF','#1E293B',false,false,true),style('Even','#FFF7FB','#1E293B',false,false,true),...pillars.map(p=>style(styleIds.get(p),Config.getPillarColor(p),Config.getPillarTextColor(p),true,true,true))].join('');
  const cell=(value,id,merge)=>`<Cell${id?` ss:StyleID="${id}"`:''}${merge?` ss:MergeAcross="${merge}"`:''}><Data ss:Type="${typeof value==='number'?'Number':'String'}">${xml(value)}</Data></Cell>`;
  const row=(cells,height)=>`<Row${height?` ss:Height="${height}"`:''}>${cells.join('')}</Row>`;
  const heads=['No',label,'Judul Konten','Pilar','Format','Status / Approval',field==='deadline'?'Tanggal Tayang':'Deadline'];if(includeBrief)heads.push('Detail Brief');
  const columns=[40,115,300,130,115,145,115,...(includeBrief?[340]:[])].map(width=>`<Column ss:Width="${width}"/>`).join('');
  const width=heads.length-1;
  const body=[row([cell('MEDIA WADUL GUS’E  /  LAPORAN KALENDER KONTEN','Title',width)],36),row([cell(`${label}: ${period}`,'Sub',width)],27),row([cell(`${rows.length} Brief  •  ${pillars.length} Pilar  •  Dibuat ${new Date().toLocaleString('id-ID')}`,'Meta',width)],25),row([cell('','Meta',width)],10),row(heads.map(h=>cell(h,'Head')),31)];
  rows.forEach((b,i)=>{
   const base=i%2?'Even':'Odd',p=pillarOf(b),other=field==='deadline'?dateKey(b.tanggal):dateKey(b.deadline);
   const vals=[i+1,dateKey(b[field]),b.judul||'',p,b.kategori_konten||'',`${b.status||'-'} / ${b.approval_status||'-'}`,other,...(includeBrief?[b.detail_brief||'']:[])];
   body.push(row(vals.map((v,j)=>cell(v,j===3?styleIds.get(p):base)),includeBrief?48:34));
  });
  const workbook=`<?xml version="1.0" encoding="UTF-8"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles>${styles}</Styles><Worksheet ss:Name="KALENDER"><Table>${columns}${body.join('')}</Table><WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>5</SplitHorizontal><TopRowBottomPane>5</TopRowBottomPane><ActivePane>2</ActivePane></WorksheetOptions></Worksheet></Workbook>`;
  Utils.download(`kalender_konten_${start}_${end}.xls`,workbook,'application/vnd.ms-excel');
 }
 function printReport(win,rows,start,end,field,includeBrief){
  const label=field==='deadline'?'Deadline Brief':'Tanggal Tayang',period=`${Utils.formatDate(start)} – ${Utils.formatDate(end)}`;
  const counts=new Map();rows.forEach(b=>{const p=pillarOf(b);counts.set(p,(counts.get(p)||0)+1)});
  const esc=Utils.esc;
  const legend=[...counts].sort((a,b)=>b[1]-a[1]).map(([p,n])=>`<span class="legend-item"><i style="background:${Config.getPillarColor(p)}"></i>${esc(p)} <strong>${n}</strong></span>`).join('');
  const other=field==='deadline'?'Tayang':'Deadline';
  const table=rows.map((b,i)=>{const p=pillarOf(b),color=Config.getPillarColor(p),text=Config.getPillarTextColor(p);
   return `<tr><td class="num" style="border-left:4px solid ${color}">${i+1}</td><td class="date-cell">${esc(Utils.formatDate(b[field]))}</td><td><strong class="content-title">${esc(b.judul||'-')}</strong>${includeBrief&&b.detail_brief?`<div class="brief-detail">${esc(b.detail_brief)}</div>`:''}</td><td><span class="pillar" style="background:${color};color:${text}">${esc(p)}</span></td><td>${esc(b.kategori_konten||'-')}</td><td><strong>${esc(b.status||'-')}</strong><small>${esc(b.approval_status||'-')}</small></td><td class="date-cell">${esc(Utils.formatDate(field==='deadline'?b.tanggal:b.deadline))}</td></tr>`}).join('');
  const html=`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Laporan Kalender Konten ${esc(period)}</title><style>
   @page{size:A4 landscape;margin:12mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#1e293b;margin:0;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}.report{max-width:1200px;margin:auto}.masthead{background:#4a1028;color:#fff;padding:22px 26px;border-radius:12px;display:flex;justify-content:space-between;align-items:end;gap:20px}.eyebrow{font-size:10px;font-weight:700;letter-spacing:1.8px;color:#f9a8d4;text-transform:uppercase}.masthead h1{font-size:24px;line-height:1.1;margin:9px 0 0}.brand{text-align:right;font-size:13px;font-weight:800;white-space:nowrap}.brand small{display:block;margin-top:5px;color:#fbcfe8;font-weight:400}.summary{display:flex;gap:12px;margin:16px 0}.summary>div{background:#fff7fb;border:1px solid #fbcfe8;border-radius:9px;padding:11px 16px;min-width:125px}.summary span{font-size:10px;color:#64748b;display:block;margin-bottom:4px}.summary strong{font-size:16px;color:#831843}.legend{display:flex;flex-wrap:wrap;gap:6px 13px;margin:0 0 15px}.legend-item{font-size:10px;display:inline-flex;align-items:center;gap:5px;color:#475569}.legend-item i{width:10px;height:10px;border-radius:3px}.legend-item strong{color:#0f172a}table{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed}thead{display:table-header-group}th{background:#831843;color:#fff;text-align:left;font-size:10px;padding:10px 8px}th:first-child{width:37px}th:nth-child(2){width:92px}th:nth-child(3){width:36%}th:nth-child(4){width:126px}th:nth-child(5){width:95px}th:nth-child(6){width:105px}th:last-child{width:91px}td{font-size:10px;line-height:1.4;padding:10px 8px;vertical-align:top;border-bottom:1px solid #e2e8f0;overflow-wrap:anywhere}tbody tr:nth-child(even){background:#fff7fb}tr{break-inside:avoid;page-break-inside:avoid}.num{color:#64748b;font-weight:700}.date-cell{font-weight:700;white-space:nowrap}.content-title{font-size:11px;color:#111827}.brief-detail{white-space:pre-wrap;color:#475569;margin-top:5px}.pillar{display:inline-block;border-radius:5px;padding:5px 7px;font-size:9px;font-weight:700}td small{display:block;color:#64748b;margin-top:3px}.footer{font-size:9px;color:#94a3b8;margin-top:15px;border-top:1px solid #e2e8f0;padding-top:8px}@media print{.masthead{border-radius:0}.report{max-width:none}}
   </style></head><body><main class="report"><div class="masthead"><div><div class="eyebrow">Laporan perencanaan konten</div><h1>Kalender Konten</h1></div><div class="brand">MEDIA WADUL GUS’E<small>${esc(Config.data.organization||'')}</small></div></div><div class="summary"><div><span>PERIODE • ${esc(label)}</span><strong>${esc(period)}</strong></div><div><span>TOTAL KONTEN</span><strong>${rows.length} Brief</strong></div><div><span>PILAR AKTIF</span><strong>${counts.size} Pilar</strong></div></div><div class="legend">${legend}</div><table><thead><tr><th>No</th><th>${esc(label)}</th><th>Judul Konten${includeBrief?' & Detail':''}</th><th>Pilar</th><th>Format</th><th>Status</th><th>${other}</th></tr></thead><tbody>${table}</tbody></table><div class="footer">MEDIA WADUL GUS’E • Dibuat ${esc(new Date().toLocaleString('id-ID'))}</div></main><script>window.onload=()=>setTimeout(()=>window.print(),350)<\/script></body></html>`;
  win.document.write(html);win.document.close();
 }
 function open(){
  const range=CalendarModule.exportRange();
  Utils.modal(
   "Export Konten Kalender",
   `<div class="form-grid">
   <div class="form-group"><label for="calExportStart">Tanggal Mulai</label><input class="input" id="calExportStart" type="date" value="${range.start}"></div>
   <div class="form-group"><label for="calExportEnd">Tanggal Akhir</label><input class="input" id="calExportEnd" type="date" value="${range.end}"></div>
   <div class="form-group"><label for="calExportDateMode">Berdasarkan</label><select class="select" id="calExportDateMode"><option value="tanggal" ${range.field==='tanggal'?'selected':''}>Tanggal Tayang</option><option value="deadline" ${range.field==='deadline'?'selected':''}>Deadline Brief</option></select></div>
   <div class="form-group"><label for="calExportType">Format</label><select class="select" id="calExportType"><option value="Excel">Laporan Excel (.xls)</option><option value="PDF">Laporan PDF (Cetak)</option></select></div>
   <div class="form-group full"><label><input id="calExportBrief" type="checkbox"> Sertakan detail brief</label><div class="file-note">Ekspor mencakup Brief aktif dalam periode terpilih. Untuk PDF, pilih “Simpan sebagai PDF” pada dialog cetak.</div></div>
   </div>`,
   `<button class="btn" data-close-modal>Batal</button>
    <button class="btn btn-primary" id="runCalExport">Ekspor</button>`
  );
  const b=Utils.q("#runCalExport");
  if(b)b.onclick=run;
 }
 async function run(){
  const start=Utils.q("#calExportStart")?.value||"";
  const end=Utils.q("#calExportEnd")?.value||"";
  if(!validDate(start)||!validDate(end)){Utils.toast('Isi tanggal mulai dan akhir yang valid.','error');return}
  if(end<start){Utils.toast('Tanggal akhir tidak boleh sebelum tanggal mulai.','error');return}
  const max=new Date(start+'T12:00:00');max.setFullYear(max.getFullYear()+1);
  if(end>Utils.dateKey(max)){Utils.toast('Rentang ekspor maksimal satu tahun.','error');return}
  const field=Utils.q('#calExportDateMode')?.value==='deadline'?'deadline':'tanggal';
  const includeBrief=!!Utils.q('#calExportBrief')?.checked,type=Utils.q('#calExportType')?.value;
  const button=Utils.q('#runCalExport');if(!button||button.disabled)return;
  // Open the print window during the click gesture so browsers do not block it after await.
  const printWindow=type==='PDF'?window.open('','_blank'):null;
  if(type==='PDF'&&!printWindow){Utils.toast('Izinkan pop-up untuk mencetak PDF.','error');return}
  button.disabled=true;button.textContent='Menyiapkan data...';
  try{
   const rows=await getRows(start,end,field);
   if(!rows.length){if(printWindow)printWindow.close();Utils.toast('Tidak ada Brief pada periode yang dipilih.','error');return}
   if(type==='PDF'){
    printReport(printWindow,rows,start,end,field,includeBrief);
   }else{
    exportExcel(rows,start,end,field,includeBrief);
    Utils.toast(`${rows.length} Brief diekspor ke Excel.`, 'success');
   }
   Utils.closeModal();
  }catch(e){if(printWindow)printWindow.close();Utils.toast(e.message||'Ekspor gagal.','error')}
  finally{if(button.isConnected){button.disabled=false;button.textContent='Ekspor'}}
 }
 return {open,run};
})();

const CalendarModule = (() => {
  let mode='brief',dateMode='tanggal',cursor=new Date();const windowInflight=new Map(),windowFresh=new Map();
  const monthNames=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const clone=v=>{try{return JSON.parse(JSON.stringify(v))}catch{return {...v}}};
  function viewRange(base=cursor){const y=base.getFullYear(),m=base.getMonth(),first=new Date(y,m,1),start=new Date(y,m,1-first.getDay()),end=new Date(start);end.setDate(start.getDate()+41);return {start,end,from:Utils.dateKey(start),to:Utils.dateKey(end)}}
  function defaultRange(){return viewRange(new Date())}
  function page(publicOnly=false){
    mode=publicOnly?'public':(mode==='public'?'brief':mode);
    if(mode==='roster'&&!StaffRoster.canView())mode='brief';
    const roster=mode==='roster';
    const modeButtons=publicOnly?'<button class="active" type="button">Brief</button>':`<button data-cal-mode="brief" class="${mode==='brief'?'active':''}">Brief</button><button data-cal-mode="task" class="${mode==='task'?'active':''}">Tugas</button>${StaffRoster.canView()?`<button data-cal-mode="roster" class="${roster?'active':''}">On / Siaga / Off</button>`:''}`;
    const dateButtons=roster?'':`<button data-cal-date-mode="tanggal" class="${dateMode==='tanggal'?'active':''}">Tanggal Tayang</button><button data-cal-date-mode="deadline" class="${dateMode==='deadline'?'active':''}">Deadline</button>`;
    const legend=Config.pillars.filter(p=>!['Lainnya',"Sidak Gus'e"].includes(p)).map(p=>`<span class="legend-item"><span class="legend-dot" style="background:${Config.getPillarColor(p)}"></span>${Utils.esc(p)}</span>`).join('');
    return `<div class="calendar-shell"><div class="calendar-bar"><div style="display:flex;align-items:center;gap:9px;flex-wrap:wrap"><div class="segmented">${modeButtons}</div><div class="segmented" title="Pilih tanggal yang ditampilkan">${dateButtons}</div>${publicOnly?'<span class="badge badge-blue">Kalender Publik • Hanya Lihat</span>':'<span class="calendar-fast-note">⚡ Detail 42 hari dicache lokal • klik card langsung buka</span>'}</div><div class="month-title" id="monthTitle"></div><div class="actions">${roster?StaffRoster.headerActions():''}${!publicOnly&&!roster&&Auth.has("calendar.create")?`<button class="btn btn-primary" data-action="new-brief">＋ Buat Brief</button>`:""}${!publicOnly&&!roster?`<button class="btn" type="button" data-action="export-calendar">⇩ Ekspor</button>`:""}<button class="btn btn-icon" data-cal-nav="-1" aria-label="Bulan sebelumnya">‹</button><button class="btn" data-cal-today>Hari ini</button><button class="btn btn-icon" data-cal-nav="1" aria-label="Bulan berikutnya">›</button></div></div>${roster?'<div id="rosterView"></div>':`<div class="calendar-legend">${legend}<span class="legend-item"><span class="legend-dot" style="background:#94a3b8"></span>Draft</span></div><div class="calendar-week">${['Min','Sen','Sel','Rab','Kam','Jum','Sab'].map(x=>`<div>${x}</div>`).join('')}</div><div id="calendarGrid" class="calendar-grid"></div>`}</div>`
  }
  function buildEventIndex(start,end){
    const index=new Map(),startKey=Utils.dateKey(start),endKey=Utils.dateKey(end),push=(key,event)=>{if(!key||key<startKey||key>endKey)return;const list=index.get(key)||[];list.push(event);index.set(key,list)};
    if(mode==='brief'||mode==='public'){
      const field=dateMode==='deadline'?'deadline':'tanggal',publicView=mode==='public',canAdminEdit=!publicView&&Auth.has('calendar.edit'),dateLabel=dateMode==='deadline'?'Deadline':'Tayang';
      for(const b of Store.briefs){
        if(b.archived||String(b.approval_status||'').trim().toLowerCase()==='batal')continue;const key=Utils.toDateKey(b[field]);if(!key||key<startKey||key>endKey)continue;
        const pillar=Config.resolvePillar(b.konten_pilar),rawApproval=String(b.approval_status||'').trim(),approval=rawApproval||(['Publish','Insight'].includes(b.status)?'Publish':b.status==='Review'?'Review':'Draft'),isDraft=approval.toLowerCase()==='draft',icon=Config.approvalStatusIcons[approval]||'📝',displayTitle=String(b.judul||'').replace(/^\s*\[DRAFT\]\s*/i,'').trim();
        push(key,{id:b.id,title:`${icon} ${displayTitle}`.trim(),tooltip:`${displayTitle} | ${dateLabel}: ${Utils.formatDate(b[field])} | ${pillar} | ${b.status||'-'} | Approval: ${approval}${b.status_updated_by?' | Status oleh: '+b.status_updated_by:''}`,color:isDraft?'#94a3b8':Config.getPillarColor(pillar),textColor:isDraft?'#ffffff':Config.getPillarTextColor(pillar),type:'brief',draft:isDraft,draggable:canAdminEdit,editable:canAdminEdit,pending:!!b._sync_pending})
      }
    }else{
      const superAdmin=Auth.has('task.view_all'),limited=!superAdmin,uid=String(Auth.session.user.id||''),uname=String(Auth.session.user.nama||'');
      for(const t of Store.tasks){
        if(t.archived)continue;const key=Utils.toDateKey(t.deadline);if(!key||key<startKey||key>endKey)continue;const icon=Config.taskStatusIcons[t.status]||'',editable=superAdmin||(limited&&((t.petugas_id&&String(t.petugas_id)===uid)||String(t.petugas||'')===uname));
        push(key,{id:t.id,title:`${icon} ${t.petugas}: ${t.judul_tugas}`.trim(),tooltip:`${t.judul_tugas} | ${t.petugas} | ${t.status}${t.status_updated_by?' | Status oleh: '+t.status_updated_by:''}`,color:'#831843',textColor:'#ffffff',type:'task',draggable:editable,editable,pending:!!t._sync_pending})
      }
    }
    return index
  }
  async function seedWindow(out,persist=true){
    if(!out)return false;const briefs=(out.briefs||[]).map(x=>({...x,_lite:false})),tasks=(out.tasks||[]).map(x=>({...x,_lite:false}));
    if(briefs.length)Store.mergeRows('briefs',briefs);if(tasks.length)Store.mergeRows('tasks',tasks);
    if(persist){await Promise.all(briefs.map(b=>ClientCache.setDetail('brief',b.id,b)).concat(tasks.map(t=>ClientCache.setDetail('task',t.id,t))));await ClientCache.setMeta('calendar_42d_v1281',{from:out.window?.from||'',to:out.window?.to||'',brief_ids:briefs.map(x=>x.id),task_ids:tasks.map(x=>x.id),generated_at:out.generated_at||Utils.isoNow()}).catch(()=>{})}
    return true
  }
  function seedChangedRows(kind,rows){for(const row of(rows||[])){if(!row?.id||row._lite!==false)continue;ClientCache.setDetail(kind==='briefs'?'brief':'task',row.id,row).catch(()=>{})}}
  async function hydrateCachedRange(range){
    const meta=await ClientCache.getMeta('calendar_42d_v1281').catch(()=>null);if(!meta||String(meta.from||'')!==String(range.from)||String(meta.to||'')!==String(range.to))return false;
    const [bs,ts]=await Promise.all([Promise.all((meta.brief_ids||[]).map(id=>ClientCache.getDetail('brief',id))),Promise.all((meta.task_ids||[]).map(id=>ClientCache.getDetail('task',id)))]),briefs=bs.map(x=>x?.record).filter(Boolean),tasks=ts.map(x=>x?.record).filter(Boolean);
    if(briefs.length)Store.mergeRows('briefs',briefs.map(x=>({...x,_lite:false})));if(tasks.length)Store.mergeRows('tasks',tasks.map(x=>({...x,_lite:false})));return !!(briefs.length||tasks.length)
  }
  async function preloadRange(range,{force=false}={}){
    if(mode==='public'||!Auth.session)return false;const key=`${range.from}|${range.to}`,freshAt=Number(windowFresh.get(key)||0);if(!force&&freshAt&&Date.now()-freshAt<45000)return true;if(windowInflight.has(key))return windowInflight.get(key);if(!force)await hydrateCachedRange(range).catch(()=>false);
    const work=(async()=>{try{const out=await API.call('getCalendarWindowV123',{from:range.from,to:range.to,days:40},{skipQueue:true});await seedWindow(out,true);windowFresh.set(key,Date.now());if(location.hash==='#calendar'&&key===`${viewRange(cursor).from}|${viewRange(cursor).to}`)render();return true}catch(e){console.warn('Calendar 42d preload:',e.message||e);return false}finally{windowInflight.delete(key)}})();windowInflight.set(key,work);return work
  }
  function preloadDefault(){return preloadRange(defaultRange())}
  function hydrateCachedDefault(){return hydrateCachedRange(defaultRange())}
  function render(){
    const title=Utils.q('#monthTitle'),grid=Utils.q('#calendarGrid');if(!title)return;
    const y=cursor.getFullYear(),m=cursor.getMonth(),range=viewRange(cursor);title.textContent=`${monthNames[m]} ${y} • 42 hari`;
    if(mode==='roster'){StaffRoster.render(cursor);return}if(!grid)return;
    const eventIndex=buildEventIndex(range.start,range.end);let html='';
    for(let i=0;i<42;i++){const d=new Date(range.start);d.setDate(range.start.getDate()+i);const ds=Utils.dateKey(d),out=d.getMonth()!==m,today=ds===Utils.today();html+=`<div class="cal-day ${out?'out':''} ${today?'today':''}" data-date="${ds}"><div class="day-number">${d.getDate()}</div>${events(ds,eventIndex)}</div>`}
    grid.innerHTML=html;bindDnD();if(mode!=='public')preloadRange(range).catch(()=>{})
  }
  function events(ds,eventIndex){const arr=eventIndex?.get(ds)||[];return arr.slice(0,5).map(e=>`<div class="cal-event ${e.type==='task'?'task':''} ${e.draft?'draft':''} ${e.pending?'pending':''}" style="background:${e.color};color:${e.textColor||'#ffffff'}" draggable="${e.draggable}" data-id="${e.id}" data-type="${e.type}" title="${Utils.esc(e.tooltip||e.title)}"><span class="cal-event-title">${Utils.esc(e.title)}</span>${e.editable?`<button type="button" class="cal-quick-edit" data-cal-quick-edit="1" aria-label="Edit cepat" title="Edit cepat">✎</button>`:''}</div>`).join('')+(arr.length>5?`<div class="cell-sub">+${arr.length-5} lainnya</div>`:'')}
  function bind(){
    Utils.qa('[data-cal-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.calMode;if(mode==='task')dateMode='deadline';const root=Utils.q('#pageContent');if(root){root.innerHTML=page();bind()}});
    Utils.qa('[data-cal-date-mode]').forEach(b=>b.onclick=()=>{dateMode=b.dataset.calDateMode;if(mode==='task')mode='brief';Utils.qa('[data-cal-mode]').forEach(x=>x.classList.toggle('active',x.dataset.calMode===mode));Utils.qa('[data-cal-date-mode]').forEach(x=>x.classList.toggle('active',x===b));render()});
    Utils.qa('[data-cal-nav]').forEach(b=>b.onclick=()=>{cursor=new Date(cursor.getFullYear(),cursor.getMonth()+Number(b.dataset.calNav),1);render()});const todayBtn=Utils.q('[data-cal-today]');if(todayBtn)todayBtn.onclick=()=>{cursor=new Date();render()};render();if(mode==='roster')StaffRoster.loadView()
  }
  function canEditRecord(type,rec){if(!rec||mode==='public')return false;if(type==='brief')return Auth.has('calendar.edit');return Auth.has('task.edit_all')||(Auth.has('task.edit_own')&&((rec.petugas_id&&String(rec.petugas_id)===String(Auth.session.user.id))||String(rec.petugas||'')===String(Auth.session.user.nama||'')))}
  function quickEdit(type,id){
    const rec=type==='brief'?Store.briefById(id):Store.taskById(id);if(!rec||!canEditRecord(type,rec))return;
    if(type==='brief'){
      const publish=String(rec.status||'')==='Publish';
      Utils.modal('Edit Cepat Kalender',`<form id="calendarQuickForm"><div class="form-grid"><div class="form-group"><label>Tanggal Tayang</label><input class="input" type="date" name="tanggal" value="${Utils.esc(Utils.toDateKey(rec.tanggal)||'')}"></div><div class="form-group"><label>Deadline</label><input class="input" type="date" name="deadline" value="${Utils.esc(Utils.toDateKey(rec.deadline)||'')}"></div><div class="form-group"><label>Status Produksi</label><select class="select" name="status" id="calendarQuickStatus">${Config.briefStatuses.map(x=>`<option ${x===rec.status?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group"><label>Status Approval</label><select class="select" name="approval_status">${Config.approvalStatuses.map(x=>`<option ${x===(rec.approval_status||'Draft')?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group full" id="calendarPublishLinkWrap" style="${publish?'':'display:none'}"><label>Link Publish</label><input class="input" type="url" name="link_konten" id="calendarPublishLink" placeholder="https://instagram.com/..." value="${Utils.esc(rec.link_konten||'')}" ${publish?'required':''}><div class="file-note">Muncul otomatis saat Status Produksi = Publish.</div></div></div><div class="file-note">✎ hanya untuk perubahan operasional. Untuk judul, tujuan, detail, pilar, petugas, jobdesk, dan data lengkap gunakan tombol <strong>Edit Brief</strong> dari Detail Brief.</div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveCalendarQuick">Simpan Cepat</button>`,'small');
      const status=Utils.q('#calendarQuickStatus'),wrap=Utils.q('#calendarPublishLinkWrap'),link=Utils.q('#calendarPublishLink');if(status)status.onchange=()=>{const on=status.value==='Publish';if(wrap)wrap.style.display=on?'':'none';if(link)link.required=on};
    }else Utils.modal('Edit Cepat Tugas',`<form id="calendarQuickForm"><div class="form-grid"><div class="form-group"><label>Deadline</label><input class="input" type="date" name="deadline" required value="${Utils.esc(Utils.toDateKey(rec.deadline)||Utils.today())}"></div><div class="form-group"><label>Status</label><select class="select" name="status">${Config.taskStatuses.map(x=>`<option ${x===(rec.status||'Belum mulai')?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group full"><label>Prioritas</label><select class="select" name="prioritas">${Config.priorities.map(x=>`<option ${x===(rec.prioritas||'Sedang')?'selected':''}>${x}</option>`).join('')}</select></div></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveCalendarQuick">Simpan Cepat</button>`,'small');
    const btn=Utils.q('#saveCalendarQuick');if(btn)btn.onclick=()=>saveQuick(type,id)
  }
  function saveQuick(type,id){
    const form=Utils.q('#calendarQuickForm');if(!form?.reportValidity())return;const rec=type==='brief'?Store.briefById(id):Store.taskById(id);if(!rec)return;const d=Utils.formData(form),previous=clone(rec),changes={};
    if(type==='brief'){['tanggal','deadline','status','approval_status'].forEach(k=>{const value=String(d[k]||'');if(String(rec[k]||'')!==value)changes[k]=value});if(String(d.status||'')==='Publish'){const link=String(d.link_konten||'').trim();if(!link){Utils.toast('Link Publish wajib diisi saat status Publish.','error');return}if(String(rec.link_konten||'')!==link)changes.link_konten=link}}
    else ['deadline','status','prioritas'].forEach(k=>{const value=String(d[k]||'');if(String(rec[k]||'')!==value)changes[k]=value});
    if(!Object.keys(changes).length){Utils.closeModal();Utils.toast('Tidak ada perubahan kalender.','info');return}if(!confirm(`Simpan ${Object.keys(changes).length} perubahan dari Kalender? Perubahan langsung tampil dan sinkronisasi server berjalan di belakang.`))return;
    const now=Utils.isoNow();
    if(Object.prototype.hasOwnProperty.call(changes,'status'))stampLocalStatusAudit(rec,rec.status,changes.status);
    else if(type==='brief'&&Object.prototype.hasOwnProperty.call(changes,'approval_status'))stampLocalStatusAudit(rec,rec.approval_status,changes.approval_status);
    Object.assign(rec,changes,{updated_at:now,_sync_pending:true,_sync_error:''});Store.rebuildIndexes();if(type==='brief'&&!rec._lite)ClientCache.setDetail('brief',id,rec).catch(()=>{});Utils.closeModal();render();Utils.toast('Perubahan Kalender langsung diterapkan • sinkronisasi latar','success');
    if(type==='brief')API.simpleCrudWrite('patchBrief',{id,changes,expected_updated_at:previous.updated_at||''},{collection:'briefs',operation:'patch',route:'calendar',id,previous,current:clone(rec),label:'Edit Cepat Kalender'});else{const record={...clone(rec),_expected_updated_at:previous.updated_at||''};delete record._sync_pending;delete record._sync_error;API.simpleCrudWrite('saveTask',{record},{collection:'tasks',operation:'save',route:'calendar',id,previous,current:clone(rec),label:'Edit Cepat Kalender'})}
  }
  function moveInstant(item,date){let rec,field;if(item.type==='brief'){rec=Store.briefById(item.id);field=dateMode==='deadline'?'deadline':'tanggal'}else{rec=Store.taskById(item.id);field='deadline'}if(!rec||!canEditRecord(item.type,rec))return;const previous=clone(rec),oldValue=rec[field];if(String(oldValue||'')===String(date||''))return;const fieldLabel=item.type==='brief'?(field==='deadline'?'deadline Brief':'tanggal tayang Brief'):'deadline Tugas';if(!confirm(`Ubah ${fieldLabel} menjadi ${Utils.formatDate(date)}? Perubahan langsung tampil dan disinkronkan di belakang.`))return;const now=Utils.isoNow();rec[field]=date;rec.updated_at=now;rec._sync_pending=true;rec._sync_error='';if(item.type==='brief'&&!rec._lite)ClientCache.setDetail('brief',item.id,rec).catch(()=>{});render();Utils.toast((item.type==='brief'?(field==='deadline'?'Deadline diperbarui':'Tanggal tayang diperbarui'):'Deadline tugas diperbarui')+' • sinkronisasi latar','success');const action=item.type==='brief'?'updateBriefField':'updateTaskField',collection=item.type==='brief'?'briefs':'tasks';API.simpleCrudWrite(action,{id:item.id,field,value:date},{collection,operation:'field',route:'calendar',id:item.id,previous,current:clone(rec),label:'Update Kalender'})}
  function bindDnD(){
    Utils.qa('.cal-event').forEach(e=>{const edit=e.querySelector('[data-cal-quick-edit]');if(edit){edit.onclick=ev=>{ev.preventDefault();ev.stopPropagation();quickEdit(e.dataset.type,e.dataset.id)};edit.onmousedown=ev=>ev.stopPropagation()}const warm=()=>{if(mode==='public')return;if(e.dataset.type==='brief'&&Store.briefById(e.dataset.id)?._lite)preloadRange(viewRange(cursor)).catch(()=>{});else if(e.dataset.type==='task')TaskModule.prefetch?.(e.dataset.id)};e.onpointerenter=warm;e.onpointerdown=warm;e.onclick=ev=>{if(ev.target.closest('[data-cal-quick-edit]'))return;if(e.dataset.type==='brief'){if(mode==='public')viewPublic(e.dataset.id);else BriefModule.viewCalendar(e.dataset.id)}else{const task=Store.taskById(e.dataset.id);if(task)TaskModule.view(task.id)}};e.ondragstart=ev=>{if(ev.target.closest('[data-cal-quick-edit]')||e.getAttribute('draggable')!=='true'){ev.preventDefault();return}ev.dataTransfer.setData('application/json',JSON.stringify({id:e.dataset.id,type:e.dataset.type}))}});
    Utils.qa('.cal-day').forEach(d=>{d.ondragover=e=>{if(mode==='public')return;e.preventDefault();d.classList.add('drop-zone','drag-over')};d.ondragleave=()=>d.classList.remove('drag-over');d.ondrop=e=>{if(mode==='public')return;e.preventDefault();d.classList.remove('drag-over');let item;try{item=JSON.parse(e.dataTransfer.getData('application/json'))}catch{return}moveInstant(item,d.dataset.date)}})
  }
  function viewPublic(id){const b=Store.briefs.find(x=>x.id===id);if(!b)return;const approval=String(b.approval_status||'Draft');Utils.modal('Jadwal Konten',`<div class="profile-hero"><div class="avatar">${Utils.initials(b.judul)}</div><div><h2 style="margin:0;font-size:20px">${Utils.esc(b.judul)}</h2><p class="cell-sub">Tayang ${Utils.formatDate(b.tanggal)} • Deadline ${Utils.formatDate(b.deadline)}</p></div></div><table style="margin-top:20px;min-width:0"><tr><td>Konten Pilar</td><td>${Utils.esc(Config.resolvePillar(b.konten_pilar)||'-')}</td></tr><tr><td>Status Produksi</td><td>${Utils.statusBadge(b.status||'-')}</td></tr><tr><td>Status Approval</td><td>${Utils.statusBadge(approval)}</td></tr></table>`,`<button class="btn" data-close-modal>Tutup</button>`,'small')}
  function exportRange(){const y=cursor.getFullYear(),m=cursor.getMonth();return {start:Utils.dateKey(new Date(y,m,1)),end:Utils.dateKey(new Date(y,m+1,0)),field:dateMode}}
  return {page,bind,quickEdit,refresh:render,preloadDefault,hydrateCachedDefault,seedWindow,seedChangedRows,exportRange};
})();

/* ================================================================
   HOT ISSUE MODULE
================================================================ */
const HotIssue = (() => {
  const detailInflight=new Map();
  const canEdit=()=>Auth.has('hotissue.edit');
  const canCreate=()=>Auth.has('hotissue.create');
  const canArchive=()=>Auth.has('hotissue.archive');
  const STATUS_OPTIONS=['Baru','Dipantau','Dijadikan Brief','Sudah Menjadi Aduan','Selesai','Diabaikan'];
  const COMPLAINT_FORM_URL="https://wadulgus.jemberkab.go.id/report/queue_reports/add";
  const COMPLAINT_PENDING_KEY='mwg_hot_complaint_pending_v1268';
  const SENTIMENT_OPTIONS=['Positif','Netral','Negatif','Campuran'];
  const URGENCY_OPTIONS=['Rendah','Sedang','Tinggi','Kritis'];
  const CATEGORY_OPTIONS=['Pelayanan Publik','Infrastruktur','Kesehatan','Pendidikan','Sosial','Ekonomi','Ketertiban','Bencana','Pemerintahan','Lingkungan','Pariwisata','Lainnya'];
  const MANUAL_FIELDS=['tanggal','judul','deskripsi','link','sumber','status'];
  const AI_FIELDS=['sentimen','kategori','urgensi','ringkasan','rekomendasi_ai','ai_detail','ai_status'];
  let state={search:'',dateFrom:'',dateTo:'',status:'',sentiment:'',category:'',urgency:'',pillar:'',answer:'',ai:'',quick:'',sort:'newest',page:1,limit:20};
  const normalizeStatus=value=>{const raw=String(value||'').trim().toLowerCase();if(['sudah menjadi aduan','menjadi aduan','aduan'].includes(raw))return 'Sudah Menjadi Aduan';if(['dijadikan brief','sudah dijadikan brief','brief'].includes(raw))return 'Dijadikan Brief';if(['selesai','sudah ditindaklanjuti','sudah'].includes(raw))return 'Selesai';if(['proses','sedang diproses','ditindaklanjuti','dipantau','monitoring'].includes(raw))return 'Dipantau';if(['diabaikan','abaikan'].includes(raw))return 'Diabaikan';return 'Baru'};
  const legacyUrgency=value=>{const raw=String(value||'').toLowerCase();if(raw==='prioritas')return 'Tinggi';if(raw==='trending'||raw==='baru')return 'Sedang';return 'Rendah'};
  const urgencyOf=h=>URGENCY_OPTIONS.includes(String(h?.urgensi||''))?String(h.urgensi):legacyUrgency(h?.label_status);
  const sentimentOf=h=>SENTIMENT_OPTIONS.includes(String(h?.sentimen||''))?String(h.sentimen):'';
  const statusOf=h=>normalizeStatus(h?.status||h?.status_tindak_lanjut);
  const detailOf=h=>{if(h?.ai_detail&&typeof h.ai_detail==='object')return h.ai_detail;try{return JSON.parse(h?.ai_detail||'{}')}catch{return {}}};
  const keywordsOf=h=>{const d=detailOf(h),raw=h?.kata_kunci||d.kata_kunci||[];return Array.isArray(raw)?raw.map(x=>String(x).trim()).filter(Boolean):String(raw||'').split(',').map(x=>x.trim()).filter(Boolean)};
  const pillarOf=h=>Config.resolvePillar(h?.konten_pilar||detailOf(h).konten_pilar||'Lainnya');
  const scoreOf=h=>Math.max(0,Math.min(100,Number(h?.skor_prioritas||detailOf(h).skor_prioritas)||0));
  const analyzedAtOf=h=>String(h?.ai_analyzed_at||detailOf(h).analyzed_at||(String(h?.ai_status||'')==='Selesai'?(h?.updated_at||h?.created_at||''):'')||'');
  const modelOf=h=>String(h?.ai_model||detailOf(h).model||'');
  const aiStatusOf=h=>{const raw=String(h?.ai_status||'').trim();if(raw)return raw;if(analyzedAtOf(h))return 'Selesai';return 'Belum'};
  const confidenceOf=h=>Math.max(0,Math.min(100,Number(h?.ai_confidence??detailOf(h).ai_confidence)||0));
  const credibilityOf=h=>String(h?.source_credibility||detailOf(h).source_credibility||'Belum Terverifikasi');
  const verificationOf=h=>String(h?.verification_status||detailOf(h).verification_status||'Perlu Verifikasi');
  const opdPrimaryOf=h=>String(h?.opd_primary||detailOf(h).opd_rekomendasi||'');
  const opdSupportOf=h=>{const raw=h?.opd_support??detailOf(h).opd_pendukung??[];if(Array.isArray(raw))return raw.map(String).filter(Boolean);try{const x=JSON.parse(String(raw||'[]'));return Array.isArray(x)?x.map(String).filter(Boolean):[]}catch{return String(raw||'').split(',').map(x=>x.trim()).filter(Boolean)}};
  const entitiesOf=h=>{const raw=h?.entities_json??detailOf(h).entities??{};if(raw&&typeof raw==='object'&&!Array.isArray(raw))return raw;try{const x=JSON.parse(String(raw||'{}'));return x&&typeof x==='object'?x:{}}catch{return {}}};
  const lifecycleOf=h=>String(h?.lifecycle_status||'').trim()||(statusOf(h)==='Selesai'?'Selesai':statusOf(h)==='Dipantau'?'Dipantau':analyzedAtOf(h)?'Dianalisis':'Baru');
  const alertOf=h=>String(h?.early_warning||'').trim();
  function confidenceBadge(h){const n=confidenceOf(h),low=n>0&&n<60;return `<span class="hot-confidence ${low?'low':''}">AI ${n||0}%</span>`}
  function credibilityBadge(h){const v=credibilityOf(h),warn=verificationOf(h)!=='Terverifikasi dari teks';return `<span class="hot-credibility ${warn?'hot-verify-warn':''}">${Utils.esc(v)}</span>`}
  function earlyWarningBadge(h){const v=alertOf(h);if(!v||v==='Stabil')return '';return `<span class="hot-alert-badge ${/kritis/i.test(v)?'critical':''}">⚠ ${Utils.esc(v)}</span>`}
  function aiStatusBadge(h){const st=aiStatusOf(h);if(st==='Antre'||st==='Proses')return `<span class="hot-ai-state processing"><span class="hot-ai-spinner"></span> Analisis AI</span>`;if(st==='Selesai')return '<span class="hot-ai-state done">✓ AI selesai</span>';if(st==='Gagal')return '<span class="hot-ai-state failed">! AI gagal</span>';if(st==='Menunggu')return '<span class="hot-ai-state waiting">◷ Menunggu AI</span>';return '<span class="hot-ai-state">○ Belum AI</span>'}
  const aiReady=()=>!!Store.systemSettings?.gemini_ai?.configured&&!!Store.systemSettings?.gemini_ai?.enabled;
  function briefMap(){const map=new Map();(Store.briefs||[]).forEach(b=>{if(b.archived||!b.hot_issue_id)return;const key=String(b.hot_issue_id),rows=map.get(key)||[];rows.push(b);map.set(key,rows)});return map}
  function linkedBriefs(id,map=briefMap()){return map.get(String(id||''))||[]}
  const COMPLAINT_PENDING_MAP_KEY='mwg_hot_complaint_pending_map_v1269';
  function complaintPendingMap(){
    let map={};
    try{const raw=localStorage.getItem(COMPLAINT_PENDING_MAP_KEY);if(raw){const parsed=JSON.parse(raw);if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))map=parsed}}catch{}
    try{const legacy=localStorage.getItem(COMPLAINT_PENDING_KEY);if(legacy){const parsed=JSON.parse(legacy),id=String(parsed?.hot_issue_id||'');if(id&&!map[id])map[id]=parsed}}catch{}
    return map
  }
  function complaintPendingInfo(id){return complaintPendingMap()[String(id||'')]||null}
  function saveComplaintPending(id,data={}){try{const map=complaintPendingMap(),key=String(id||'');if(!key)return;map[key]={...(map[key]||{}),hot_issue_id:key,...data};localStorage.setItem(COMPLAINT_PENDING_MAP_KEY,JSON.stringify(map));localStorage.setItem(COMPLAINT_PENDING_KEY,JSON.stringify(map[key]))}catch{}}
  function clearComplaintPending(id){try{const map=complaintPendingMap(),key=String(id||'');delete map[key];localStorage.setItem(COMPLAINT_PENDING_MAP_KEY,JSON.stringify(map));const legacy=JSON.parse(localStorage.getItem(COMPLAINT_PENDING_KEY)||'null');if(String(legacy?.hot_issue_id||'')===key)localStorage.removeItem(COMPLAINT_PENDING_KEY)}catch{}}
  const complaintStatusOf=h=>String(h?.aduan_id||'').trim()?'Sudah Menjadi Aduan':(String(h?.aduan_status||'').trim()||(complaintPendingInfo(h?.id)?'Proses Menjadi Aduan':''));
  const complaintFinal=h=>complaintStatusOf(h)==='Sudah Menjadi Aduan';
  const complaintProcess=h=>!complaintFinal(h)&&['Proses Menjadi Aduan','Verifikasi ID Aduan'].includes(complaintStatusOf(h));
  const complaintProcessActions=h=>complaintProcess(h)?`<button class="btn btn-sm btn-soft" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Lanjutkan Aduan</button><button class="btn btn-sm" data-action="complaint-confirm-id" data-id="${Utils.esc(h.id)}">${h.aduan_pending_id?'⏳ Verifikasi ID':'ID Aduan'}</button>`:`<button class="btn btn-sm btn-soft" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Jadikan Aduan</button>`;
  const effectiveStatus=(h,map=briefMap())=>complaintFinal(h)?'Sudah Menjadi Aduan':linkedBriefs(h?.id,map).length?'Dijadikan Brief':statusOf(h);
  function sentimentBadge(value){const v=String(value||'Netral'),cls=v==='Positif'?'positive':v==='Negatif'?'negative':v==='Campuran'?'mixed':'neutral';return `<span class="hot-sentiment ${cls}">${Utils.esc(v)}</span>`}
  function urgencyBadge(value){const v=String(value||'Rendah'),cls=v==='Kritis'?'critical':v==='Tinggi'?'high':v==='Sedang'?'medium':'low';return `<span class="hot-urgency ${cls}">${Utils.esc(v)}</span>`}
  function statusBadge(value){const v=normalizeStatus(value),cls=(v==='Selesai'||v==='Sudah Menjadi Aduan')?'badge-green':v==='Dipantau'?'badge-orange':v==='Dijadikan Brief'?'badge-purple':v==='Diabaikan'?'badge-gray':'badge-blue';return `<span class="badge ${cls}">${v==='Sudah Menjadi Aduan'?'✓ ':''}${Utils.esc(v)}</span>`}
  const platformOf=url=>{const s=String(url||'').toLowerCase();if(s.includes('instagram.com'))return 'Instagram';if(s.includes('tiktok.com'))return 'TikTok';if(s.includes('youtube.com')||s.includes('youtu.be'))return 'YouTube';if(s.includes('facebook.com')||s.includes('fb.watch'))return 'Facebook';if(s.includes('threads.net'))return 'Threads';if(s.includes('x.com')||s.includes('twitter.com'))return 'X';return url?'Website':'Manual'};
  const comparable=v=>JSON.stringify(v??'');
  function filteredRows(map){
    const q=String(state.search||'').toLowerCase();
    const rows=(Store.hotIssues||[]).filter(h=>{
      const briefs=linkedBriefs(h.id,map),answered=briefs.length>0,status=effectiveStatus(h,map),sentiment=sentimentOf(h),urgency=urgencyOf(h),pillar=pillarOf(h),date=Utils.toDateKey(h.tanggal)||'';
      if(q&&![h.id,h.judul,h.deskripsi,h.sumber,h.ringkasan,h.kategori,h.rekomendasi_ai,keywordsOf(h).join(' '),pillar,...briefs.map(b=>b.id+' '+b.judul)].join(' ').toLowerCase().includes(q))return false;
      if((state.dateFrom||state.dateTo)&&!date)return false;if(state.dateFrom&&date<state.dateFrom)return false;if(state.dateTo&&date>state.dateTo)return false;
      if(state.status&&status!==state.status)return false;if(state.sentiment&&sentiment!==state.sentiment)return false;if(state.category&&String(h.kategori||'')!==state.category)return false;if(state.urgency&&urgency!==state.urgency)return false;
      if(state.pillar&&pillar!==Config.resolvePillar(state.pillar))return false;if(state.answer==='answered'&&!answered)return false;if(state.answer==='unanswered'&&answered)return false;
      if(state.ai==='analyzed'&&aiStatusOf(h)!=='Selesai')return false;if(state.ai==='unanalyzed'&&aiStatusOf(h)==='Selesai')return false;const alertIds=new Set((hotTrendState.data?.alerts||[]).map(x=>String(x.lead_id||'')));if(state.quick==='critical'&&urgency!=='Kritis')return false;if(state.quick==='rising'&&!alertIds.has(String(h.id)))return false;if(state.quick==='verify'&&verificationOf(h)==='Terverifikasi dari teks')return false;if(state.quick==='open'&&['Tindak Lanjut','Selesai','Arsip'].includes(lifecycleOf(h)))return false;if(state.quick==='done'&&lifecycleOf(h)!=='Selesai')return false;if(state.quick==='complaint'&&!complaintFinal(h))return false;return true;
    });
    rows.sort((a,b)=>{const text=(x)=>String(x||'').trim().toLocaleLowerCase('id-ID'),cmp=(x,y)=>text(x).localeCompare(text(y),'id-ID',{sensitivity:'base'}),dateKey=x=>String(Utils.toDateKey(x?.tanggal)||'')+'|'+String(x?.updated_at||x?.created_at||''),sentRank=x=>sentimentOf(x)==='Negatif'?4:sentimentOf(x)==='Campuran'?3:sentimentOf(x)==='Netral'?2:sentimentOf(x)==='Positif'?1:0,urgRank=x=>urgencyOf(x)==='Kritis'?4:urgencyOf(x)==='Tinggi'?3:urgencyOf(x)==='Sedang'?2:1,statusRank=x=>{const i=STATUS_OPTIONS.indexOf(effectiveStatus(x,map));return i<0?99:i};if(state.sort==='oldest')return dateKey(a).localeCompare(dateKey(b));if(state.sort==='title_asc')return cmp(a.judul,b.judul);if(state.sort==='title_desc')return cmp(b.judul,a.judul);if(state.sort==='priority'||state.sort==='urgency_desc')return urgRank(b)-urgRank(a)||scoreOf(b)-scoreOf(a)||String(b.tanggal||'').localeCompare(String(a.tanggal||''));if(state.sort==='urgency_asc')return urgRank(a)-urgRank(b)||scoreOf(a)-scoreOf(b);if(state.sort==='negative')return sentRank(b)-sentRank(a)||scoreOf(b)-scoreOf(a);if(state.sort==='sentiment_asc')return sentRank(a)-sentRank(b)||scoreOf(a)-scoreOf(b);if(state.sort==='category_asc')return cmp(a.kategori,b.kategori);if(state.sort==='category_desc')return cmp(b.kategori,a.kategori);if(state.sort==='status_asc')return statusRank(a)-statusRank(b)||cmp(a.judul,b.judul);if(state.sort==='status_desc')return statusRank(b)-statusRank(a)||cmp(a.judul,b.judul);return dateKey(b).localeCompare(dateKey(a))});
    return rows;
  }
  function sortStateFor(column){const map={date:['newest','oldest'],title:['title_asc','title_desc'],sentiment:['negative','sentiment_asc'],category:['category_asc','category_desc'],urgency:['urgency_desc','urgency_asc'],status:['status_asc','status_desc']};return map[column]||['newest','oldest']}
  function sortIndicator(column){const pair=sortStateFor(column),active=pair.includes(state.sort),arrow=!active?'↕':state.sort===pair[0]?'▼':'▲';return `<span class="hot-sort-indicator">${arrow}</span>`}
  function sortableTh(column,label){const active=sortStateFor(column).includes(state.sort);return `<th class="hot-sortable-th ${active?'active':''}" data-hot-sort-column="${column}" title="Klik untuk urutkan">${label}${sortIndicator(column)}</th>`}
  function hotStatusUpdaterCell(h){
    const who=String(h?.status_updated_by||'').trim(),at=String(h?.status_updated_at||'').trim();
    if(!who&&!at)return '<span class="cell-sub">Belum ada perubahan status</span>';
    return `<div class="hot-status-updater"><strong>${Utils.esc(who||'Pengguna')}</strong>${at?`<div class="cell-sub">${Utils.esc(Utils.formatDateTime(at))}</div>`:''}</div>`;
  }
  function statusSelect(h,map){const linked=linkedBriefs(h.id,map).length>0,current=effectiveStatus(h,map);if(complaintFinal(h))return '<span class="hot-complaint-badge">✓ Sudah Menjadi Aduan</span>';if(linked)return `<span class="badge badge-purple">Dijadikan Brief</span>${complaintProcess(h)?'<div style="margin-top:5px"><span class="hot-complaint-badge process">⏳ Proses Aduan</span></div>':''}`;return `<select class="select hot-status-select" data-hot-status-select data-id="${Utils.esc(h.id)}" data-current="${Utils.esc(current)}">${STATUS_OPTIONS.filter(x=>!['Dijadikan Brief','Sudah Menjadi Aduan'].includes(x)).map(x=>`<option ${x===current?'selected':''}>${x}</option>`).join('')}</select>${complaintProcess(h)?'<div style="margin-top:5px"><span class="hot-complaint-badge process">⏳ Proses Aduan</span></div>':''}`}
  function rowHtml(h,map){const briefs=linkedBriefs(h.id,map),answered=briefs.length>0,sentiment=sentimentOf(h),urgency=urgencyOf(h),score=scoreOf(h),keywords=keywordsOf(h).slice(0,4);return `<tr><td><strong>${Utils.formatDate(h.tanggal)}</strong><div class="cell-sub">${Utils.esc(h.sumber||platformOf(h.link))}</div>${h._sync_pending?'<div style="margin-top:6px"><span class="hot-sync-state">↻ Sinkronisasi</span></div>':''}</td><td class="hot-title-cell"><div class="hot-title-main">${Utils.esc(h.judul||'-')}</div><div class="hot-title-sub">${Utils.esc(h.deskripsi||h.ringkasan||'Buka detail untuk kronologi/transkrip.')}</div>${h.link?`<a class="task-link-label" href="${Utils.esc(h.link)}" target="_blank" rel="noopener">${platformOf(h.link)} ↗</a>`:''}</td><td class="hot-summary-cell">${h.ringkasan?`<div class="hot-ai-summary">${Utils.esc(h.ringkasan)}</div>`:`<div class="hot-ai-empty">${aiStatusBadge(h)}</div>`}${keywords.length?`<div class="hot-keywords">${keywords.map(x=>`<span class="hot-keyword">${Utils.esc(x)}</span>`).join('')}</div>`:''}</td><td>${sentiment?sentimentBadge(sentiment):aiStatusBadge(h)}</td><td><strong>${Utils.esc(h.kategori||'-')}</strong><div class="cell-sub">${Utils.esc(pillarOf(h))}</div><div style="margin-top:6px">${credibilityBadge(h)}</div></td><td>${urgencyBadge(urgency)}<div style="margin-top:6px">${confidenceBadge(h)}</div>${earlyWarningBadge(h)}<div class="hot-score" style="margin-top:7px">${score}<small>/100</small></div></td><td>${statusSelect(h,map)}<div style="margin-top:6px"><span class="badge ${answered?'badge-purple':'badge-gray'}">${answered?briefs.length+' Brief':'Belum Brief'}</span></div>${canEdit()?`<div class="hot-complaint-inline-actions" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${complaintFinal(h)?`<button class="btn btn-sm" data-action="view-hot" data-id="${Utils.esc(h.id)}">✓ Lihat Aduan</button>`:complaintProcessActions(h)}</div>`:''}</td><td class="hot-status-updater-cell">${hotStatusUpdaterCell(h)}</td><td class="hot-action-cell"><div class="task-actions"><button class="btn btn-sm" data-action="view-hot" data-id="${Utils.esc(h.id)}">Detail</button>${canEdit()?`<button class="btn btn-sm btn-soft" data-action="analyze-hot" data-id="${Utils.esc(h.id)}" ${aiReady()?'':'disabled'}>✨ AI</button><button class="btn btn-sm" data-action="ai-draft-hot" data-id="${Utils.esc(h.id)}">📝 Draf</button><button class="btn btn-sm" data-action="edit-hot" data-id="${Utils.esc(h.id)}">Edit</button>`:''}${canArchive()?`<button class="btn btn-sm btn-danger" data-action="delete-hot" data-id="${Utils.esc(h.id)}">Hapus</button>`:''}</div></td></tr>`}
  function mobileCard(h,map){const briefs=linkedBriefs(h.id,map),answered=briefs.length>0,sentiment=sentimentOf(h),urgency=urgencyOf(h),score=scoreOf(h),source=String(h.sumber||platformOf(h.link)||'Sumber'),platform=platformOf(h.link),current=effectiveStatus(h,map),caption=String(h.deskripsi||h.ringkasan||'Buka detail untuk kronologi/transkrip.'),aiSummary=String(h.ringkasan||'').trim();return `<article class="hot-mobile-card hot-instagram-post"><header class="hot-post-head"><div class="hot-post-avatar">${Utils.esc(Utils.initials(source))}</div><div class="hot-post-account"><strong>${Utils.esc(source)}</strong><span>${Utils.formatDate(h.tanggal)} • ${Utils.esc(platform)}${h._sync_pending?' • menyinkronkan':''}</span></div><div class="hot-post-head-state">${statusBadge(current)}</div></header><div class="hot-post-body" data-action="view-hot" data-id="${Utils.esc(h.id)}"><h4>${Utils.esc(h.judul||'-')}</h4><p class="hot-post-caption">${Utils.esc(caption)}</p></div><div class="hot-post-actionbar"><button class="hot-post-action" type="button" data-action="view-hot" data-id="${Utils.esc(h.id)}">◉ Detail</button>${canEdit()?`<button class="hot-post-action primary" type="button" data-action="ai-draft-hot" data-id="${Utils.esc(h.id)}">📝 Draf Brief</button><button class="hot-post-action" type="button" data-action="analyze-hot" data-id="${Utils.esc(h.id)}" ${aiReady()?'':'disabled'}>✨ AI</button>${complaintFinal(h)?'':complaintProcess(h)?`<button class="hot-post-action" type="button" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Lanjut Aduan</button><button class="hot-post-action" type="button" data-action="complaint-confirm-id" data-id="${Utils.esc(h.id)}">ID Aduan</button>`:`<button class="hot-post-action" type="button" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Aduan</button>`}`:''}${h.link?`<button class="hot-post-action" type="button" data-action="open-link" data-url="${Utils.esc(h.link)}">↗ Sumber</button>`:''}</div><div class="hot-post-meta">${sentiment?sentimentBadge(sentiment):aiStatusBadge(h)}${urgencyBadge(urgency)}<span class="badge badge-gray">Skor ${score}/100</span><span class="badge ${answered?'badge-purple':'badge-gray'}">${answered?briefs.length+' Brief':'Belum Brief'}</span>${h.kategori?`<span class="badge badge-gray">${Utils.esc(h.kategori)}</span>`:''}</div>${aiSummary&&aiSummary!==caption?`<div class="hot-post-ai"><strong>Ringkasan AI</strong><p>${Utils.esc(aiSummary)}</p></div>`:''}<footer class="hot-post-footer"><div>${statusSelect(h,map)}${statusAuditHtml(h,true)}</div>${canEdit()?`<div class="hot-post-admin"><button class="btn btn-sm" data-action="edit-hot" data-id="${Utils.esc(h.id)}">Edit</button>${canArchive()?`<button class="btn btn-sm btn-danger" data-action="delete-hot" data-id="${Utils.esc(h.id)}">Hapus</button>`:''}</div>`:canArchive()?`<div class="hot-post-admin"><button class="btn btn-sm btn-danger" data-action="delete-hot" data-id="${Utils.esc(h.id)}">Hapus</button></div>`:''}</footer></article>`}
  function statusTabButtonsHtml(map){const counts=Object.fromEntries(STATUS_OPTIONS.map(x=>[x,0]));(Store.hotIssues||[]).forEach(h=>{const key=effectiveStatus(h,map);counts[key]=(counts[key]||0)+1});const items=[...STATUS_OPTIONS,''];return items.map(value=>{const label=value||'Semua',active=state.status===value;return `<button class="hot-status-tab ${active?'active':''}" type="button" role="tab" aria-selected="${active?'true':'false'}" data-hot-status-tab="${Utils.esc(value)}">${Utils.esc(label)}<span class="hot-status-tab-count">${value?Utils.num(counts[value]||0):Utils.num((Store.hotIssues||[]).length)}</span></button>`}).join('')}
  function bindStatusTabs(){const box=Utils.q('#hotStatusTabs');if(!box)return;Utils.qa('[data-hot-status-tab]',box).forEach(btn=>btn.onclick=()=>{state.status=String(btn.dataset.hotStatusTab||'');state.page=1;renderResults()})}
  function renderStatusTabs(){const box=Utils.q('#hotStatusTabs');if(!box)return;box.innerHTML=statusTabButtonsHtml(briefMap());bindStatusTabs()}
  function resultHtml(){const map=briefMap(),rows=filteredRows(map),pages=Math.max(1,Math.ceil(rows.length/state.limit));state.page=Math.min(Math.max(1,state.page),pages);const sliced=rows.slice((state.page-1)*state.limit,state.page*state.limit),nums=[];for(let p=Math.max(1,state.page-2);p<=Math.min(pages,state.page+2);p++)nums.push(`<button class="btn btn-sm ${p===state.page?'active':''}" data-hot-page="${p}">${p}</button>`);const failure=BackgroundSyncManager.state().module_errors?.hotIssues;const empty=failure?`<div class="empty"><div class="empty-icon">⚠️</div>Data Hot Issue belum berhasil dibaca dari server. <button class="btn btn-sm" type="button" data-hot-read-retry>Muat ulang data</button></div>`:!Store.isModuleReady('hotIssues')?'<div class="empty"><div class="empty-icon">↻</div>Memuat Hot Issue dari server…</div>':'<div class="empty"><div class="empty-icon">🔥</div>Tidak ada Hot Issue yang sesuai filter.</div>';return `${sliced.length?`<div class="hot-desktop-table"><div class="table-wrap"><table class="hot-table"><thead><tr>${sortableTh('date','Tanggal / Sumber')}${sortableTh('title','Hot Issue')}<th>Ringkasan AI</th>${sortableTh('sentiment','Sentimen')}${sortableTh('category','Kategori / Pilar')}${sortableTh('urgency','Urgensi')}${sortableTh('status','Status')}<th>Update Oleh</th><th>Aksi</th></tr></thead><tbody>${sliced.map(h=>rowHtml(h,map)).join('')}</tbody></table></div></div><div class="hot-mobile-grid">${sliced.map(h=>mobileCard(h,map)).join('')}</div>`:empty}<div class="pagination-bar"><span class="pagination-info">${Utils.num(rows.length)} Hot Issue • Halaman ${state.page} dari ${pages}</span>${pages>1?`<div class="pagination-controls"><button class="btn btn-sm" data-hot-page="${Math.max(1,state.page-1)}" ${state.page<=1?'disabled':''}>‹</button>${nums.join('')}<button class="btn btn-sm" data-hot-page="${Math.min(pages,state.page+1)}" ${state.page>=pages?'disabled':''}>›</button></div>`:''}</div>`}
  async function retryHotRead(){const buttons=Utils.qa('[data-hot-read-retry]');buttons.forEach(b=>b.disabled=true);try{const ok=await BackgroundSyncManager.refreshModule('hotIssues',{force:true});if(!ok)throw new Error(BackgroundSyncManager.state().module_errors?.hotIssues?.message||'Server belum berhasil merespons.')}catch(e){Utils.toast('Gagal membaca Hot Issue: '+e.message,'error')}finally{buttons.forEach(b=>b.disabled=false)}}
  function hotReadNoticeHtml(){const err=BackgroundSyncManager.state().module_errors?.hotIssues;if(err)return `<div class="login-note" style="margin-bottom:14px" role="alert"><strong>Data Hot Issue belum tersinkron.</strong> ${Utils.esc(err.message||'Gagal membaca server.')} Data yang tersimpan di perangkat tetap ditampilkan. <button class="btn btn-sm" type="button" data-hot-read-retry>Muat ulang data</button></div>`;if(!Store.isModuleReady('hotIssues'))return '<div class="login-note" style="margin-bottom:14px" role="status">Memuat data Hot Issue dari server…</div>';return ''}
  function bindResultActions(box){Utils.qa('[data-hot-read-retry]',box).forEach(btn=>btn.onclick=retryHotRead);Utils.qa('[data-hot-quick]',document).forEach(btn=>btn.onclick=()=>{const q=String(btn.dataset.hotQuick||'');state.quick=state.quick===q?'':q;state.page=1;renderResults();Utils.qa('[data-hot-quick]',document).forEach(x=>x.classList.toggle('active',String(x.dataset.hotQuick||'')===state.quick))});Utils.qa('[data-hot-page]',box).forEach(btn=>btn.onclick=()=>{state.page=Number(btn.dataset.hotPage)||1;renderResults();box.scrollIntoView({behavior:'smooth',block:'start'})});Utils.qa('[data-hot-sort-column]',box).forEach(th=>th.onclick=()=>{const pair=sortStateFor(th.dataset.hotSortColumn),idx=pair.indexOf(state.sort);state.sort=idx===0?pair[1]:pair[0];state.page=1;const sortSel=Utils.q('#hotSort');if(sortSel)sortSel.value=state.sort;renderResults()});Utils.qa('[data-hot-status-select]',box).forEach(sel=>sel.onchange=async()=>{const prior=sel.dataset.current||'Baru',next=sel.value;if(next===prior)return;if(!confirm(`Ubah status Hot Issue menjadi ${next}? Perubahan langsung tampil dan disinkronkan di belakang.`)){sel.value=prior;return}await updateStatus(sel.dataset.id,next)})}
  function renderResults(){renderStatusTabs();const box=Utils.q('#hotIssueResults');if(!box)return;box.innerHTML=resultHtml();bindResultActions(box)}
  function hotTabButtonsHtml(){const tabs=[['today','Ringkasan Hari Ini'],['trend','Intelijen 7/30 Hari'],['weekly','Intelijen Mingguan'],['history','Arsip Ringkasan'],['list','Daftar Isu']];return `<div class="hot-feature-tabs" id="hotFeatureTabs" role="tablist" aria-label="Fitur Hot Issue">${tabs.map(([id,label])=>`<button type="button" class="hot-feature-tab ${hotViewTab===id?'active':''}" data-hot-view-tab="${id}" role="tab">${label}</button>`).join('')}</div>`}
  function hotListPanelHtml(categories,map){const quick=[['critical','🔴 Kritis'],['rising','↗ Tren Naik'],['verify','⚠ Perlu Verifikasi'],['open','⏳ Belum Ditindaklanjuti'],['done','✓ Selesai'],['complaint','✓ Sudah Aduan']];return `<div class="card card-pad hot-page-card"><div class="hot-quick-filters">${quick.map(([id,label])=>`<button type="button" class="hot-quick-filter ${state.quick===id?'active':''}" data-hot-quick="${id}">${label}</button>`).join('')}</div><div id="hotStatusTabs" class="hot-status-tabs" role="tablist" aria-label="Filter status Hot Issue">${statusTabButtonsHtml(map)}</div><button class="btn hot-mobile-filter-toggle mobile-only" type="button" id="hotMobileFilterToggle">⚙ Filter lainnya</button><div class="hot-filter-grid" id="hotFilterGrid"><div class="form-group hot-search-group"><label>Pencarian</label><input id="hotSearch" class="input" placeholder="Cari judul, ringkasan, kategori, kata kunci, sumber..." value="${Utils.esc(state.search)}"></div><div class="form-group"><label>Tanggal Awal</label><input id="hotDateFrom" class="input" type="date" value="${Utils.esc(state.dateFrom)}"></div><div class="form-group"><label>Tanggal Akhir</label><input id="hotDateTo" class="input" type="date" value="${Utils.esc(state.dateTo)}"></div><div class="form-group"><label>Sentimen</label><select id="hotSentiment" class="select"><option value="">Semua sentimen</option>${SENTIMENT_OPTIONS.map(x=>`<option ${state.sentiment===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group"><label>Kategori</label><select id="hotCategory" class="select"><option value="">Semua kategori</option>${categories.map(x=>`<option ${state.category===x?'selected':''}>${Utils.esc(x)}</option>`).join('')}</select></div><div class="form-group"><label>Urgensi</label><select id="hotUrgency" class="select"><option value="">Semua urgensi</option>${URGENCY_OPTIONS.map(x=>`<option ${state.urgency===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group"><label>Konten Pilar</label><select id="hotPillar" class="select"><option value="" ${!state.pillar?'selected':''}>Semua pilar</option>${Config.pillars.map(x=>`<option ${state.pillar&&Config.resolvePillar(state.pillar)===Config.resolvePillar(x)?'selected':''}>${Utils.esc(x)}</option>`).join('')}</select></div><div class="form-group"><label>Status Brief</label><select id="hotAnswer" class="select"><option value="">Semua</option><option value="answered" ${state.answer==='answered'?'selected':''}>Sudah menjadi Brief</option><option value="unanswered" ${state.answer==='unanswered'?'selected':''}>Belum menjadi Brief</option></select></div><div class="form-group"><label>Status AI</label><select id="hotAi" class="select"><option value="">Semua</option><option value="analyzed" ${state.ai==='analyzed'?'selected':''}>Sudah dianalisis</option><option value="unanalyzed" ${state.ai==='unanalyzed'?'selected':''}>Belum dianalisis</option></select></div><div class="form-group"><label>Urutan</label><select id="hotSort" class="select"><option value="newest" ${state.sort==='newest'?'selected':''}>Tanggal terbaru</option><option value="oldest" ${state.sort==='oldest'?'selected':''}>Tanggal terlama</option><option value="title_asc" ${state.sort==='title_asc'?'selected':''}>Judul A–Z</option><option value="title_desc" ${state.sort==='title_desc'?'selected':''}>Judul Z–A</option><option value="urgency_desc" ${['priority','urgency_desc'].includes(state.sort)?'selected':''}>Urgensi tertinggi</option><option value="urgency_asc" ${state.sort==='urgency_asc'?'selected':''}>Urgensi terendah</option><option value="negative" ${state.sort==='negative'?'selected':''}>Sentimen negatif dahulu</option><option value="sentiment_asc" ${state.sort==='sentiment_asc'?'selected':''}>Sentimen positif dahulu</option><option value="category_asc" ${state.sort==='category_asc'?'selected':''}>Kategori A–Z</option><option value="category_desc" ${state.sort==='category_desc'?'selected':''}>Kategori Z–A</option><option value="status_asc" ${state.sort==='status_asc'?'selected':''}>Status awal–akhir</option><option value="status_desc" ${state.sort==='status_desc'?'selected':''}>Status akhir–awal</option></select></div><div class="form-group"><label>Per Halaman</label><select id="hotLimit" class="select">${[20,40,80].map(n=>`<option value="${n}" ${state.limit===n?'selected':''}>${n} data</option>`).join('')}</select></div><div class="form-group"><label>&nbsp;</label><button class="btn" id="hotReset" style="width:100%">Reset Filter</button></div></div><div id="hotIssueResults">${resultHtml()}</div></div>`}
  function page(){const rows=Store.hotIssues||[],map=briefMap(),categories=[...new Set([...CATEGORY_OPTIONS,...rows.map(x=>x.kategori).filter(Boolean)])];return `<div class="section-row"><div class="section-title"><h3>Hot Issue Monitoring</h3><p>Ringkasan harian, intelijen 7/30 hari, early warning, analitik OPD, intelijen mingguan, arsip analisis, dan daftar isu.</p></div>${canCreate()?'<div class="actions"><button class="btn" type="button" id="downloadHotTemplate">⇩ Template</button><button class="btn btn-soft" type="button" id="importHotBulk">⇧ Impor PDF/Excel/CSV</button><button class="btn btn-primary" data-action="new-hot">＋ Tambah Isu</button></div>':''}</div>${hotReadNoticeHtml()}${!aiReady()?`<div class="login-note" style="margin-bottom:14px">Gemini belum aktif. Hot Issue tetap dapat disimpan cepat; analisis otomatis akan dilanjutkan saat Gemini aktif.</div>`:''}${hotTabButtonsHtml()}<section data-hot-tab-panel="today"><div id="hotDailyIntelligence">${hotDailyIntelligenceHtml()}</div></section><section data-hot-tab-panel="trend" hidden><div id="hotTrendPanel">${hotTrendPanelHtml()}</div></section><section data-hot-tab-panel="weekly" hidden><div id="hotWeeklyPanel">${hotWeeklyPanelHtml()}</div></section><section data-hot-tab-panel="history" hidden><div id="hotHistoryPanel">${hotHistoryPanelHtml()}</div></section><section data-hot-tab-panel="list" hidden>${hotListPanelHtml(categories,map)}</section>`}
  function renderHotTabVisibility(){Utils.qa('[data-hot-tab-panel]').forEach(el=>el.hidden=el.dataset.hotTabPanel!==hotViewTab);Utils.qa('[data-hot-view-tab]').forEach(btn=>btn.classList.toggle('active',btn.dataset.hotViewTab===hotViewTab));if(hotViewTab==='today')renderHotDailyIntelligence();if(hotViewTab==='trend'){renderHotTrend();loadHotTrend(false)}if(hotViewTab==='weekly'){renderHotWeekly();loadHotWeekly(false)}if(hotViewTab==='history'){renderHotHistory();loadHotHistory(false)}}
  function setHotViewTab(tab){if(!['today','trend','weekly','history','list'].includes(tab))tab='today';hotViewTab=tab;renderHotTabVisibility()}
  function bind(){const ids={search:'hotSearch',dateFrom:'hotDateFrom',dateTo:'hotDateTo',sentiment:'hotSentiment',category:'hotCategory',urgency:'hotUrgency',pillar:'hotPillar',answer:'hotAnswer',ai:'hotAi',sort:'hotSort'};Object.entries(ids).forEach(([key,id])=>{const el=Utils.q('#'+id);if(!el)return;const apply=()=>{state[key]=el.value.trim();state.page=1;renderResults()};if(key==='search')el.oninput=Utils.debounce(apply,180);else el.onchange=apply});const limit=Utils.q('#hotLimit'),reset=Utils.q('#hotReset'),mobileFilter=Utils.q('#hotMobileFilterToggle'),filterGrid=Utils.q('#hotFilterGrid'),importBtn=Utils.q('#importHotBulk'),templateBtn=Utils.q('#downloadHotTemplate');if(importBtn)importBtn.onclick=openHotBulkImport;Utils.qa('[data-hot-read-retry]').forEach(btn=>btn.onclick=retryHotRead);if(templateBtn)templateBtn.onclick=downloadHotTemplate;if(limit)limit.onchange=()=>{state.limit=Number(limit.value)||20;state.page=1;renderResults()};if(reset)reset.onclick=()=>{state={search:'',dateFrom:'',dateTo:'',status:'',sentiment:'',category:'',urgency:'',pillar:'',answer:'',ai:'',quick:'',sort:'newest',page:1,limit:20};App.navigate('hotissues',false)};if(mobileFilter&&filterGrid)mobileFilter.onclick=()=>{const open=filterGrid.classList.toggle('mobile-filter-open');mobileFilter.textContent=open?'✕ Tutup filter':'⚙ Filter lainnya'};Utils.qa('[data-hot-view-tab]').forEach(btn=>btn.onclick=()=>setHotViewTab(btn.dataset.hotViewTab));renderResults();renderHotDailyIntelligence();renderHotTabVisibility();scheduleHotAiStatusPoll(250)}

  const HOT_IMPORT_MAX_ROWS=500,HOT_IMPORT_MAX_BYTES=8*1024*1024;
  const HOT_IMPORT_FIELDS=['judul','deskripsi','sumber','link'];
  let hotImportState={file:null,items:[],rawCount:0},hotImportReader=null,hotImportReadId=0,hotImportObserver=null,hotPdfReportCleanup=null,xlsxLoader=null,lastHotImportReport=null,hotAiPollTimer=null,hotAiPollBusy=false,hotDailyState={coverage:null,daily:null},hotViewTab='today',hotTrendState={loaded:false,loading:false,data:null,error:'',days:7},hotWeeklyState={loaded:false,loading:false,data:null,error:''},hotHistoryState={loaded:false,loading:false,rows:[],error:'',page:1,limit:15,total:0,total_pages:1};
  const hotDailyStopWords=new Set(['yang','dan','atau','dari','untuk','pada','dengan','ini','itu','ada','agar','karena','kami','saya','warga','jember','terkait','mohon','tolong','di','ke','sebagai','dalam','atas','oleh','akan','sudah','belum','dapat','bisa','sebuah']);
  function hotRowsForDate(date){return (Store.hotIssues||[]).filter(h=>Utils.toDateKey(h.tanggal)===date)}
  function hotPreviousDateKey(date){const d=new Date(String(date||Utils.today())+'T12:00:00');d.setDate(d.getDate()-1);return Utils.dateKey(d)}
  function hotDailyStats(rows){const s={total:rows.length,sentiment:{Positif:0,Netral:0,Negatif:0,Campuran:0},urgency:{Rendah:0,Sedang:0,Tinggi:0,Kritis:0},sources:new Set(),needsAction:0,analyzed:0};rows.forEach(h=>{const se=sentimentOf(h)||'Netral',ur=urgencyOf(h)||'Rendah';if(Object.prototype.hasOwnProperty.call(s.sentiment,se))s.sentiment[se]++;if(Object.prototype.hasOwnProperty.call(s.urgency,ur))s.urgency[ur]++;const src=String(h.sumber||platformOf(h.link)||'').trim();if(src)s.sources.add(src);if(!['Selesai','Diabaikan','Dijadikan Brief','Sudah Menjadi Aduan'].includes(effectiveStatus(h)))s.needsAction++;if(aiStatusOf(h)==='Selesai')s.analyzed++;});s.sourceCount=s.sources.size;s.highCritical=s.urgency.Tinggi+s.urgency.Kritis;return s}
  function hotDailyCategoryTrend(rows,previousRows){const count=list=>{const out={};list.forEach(x=>{const k=String(x.kategori||'Lainnya').trim()||'Lainnya';out[k]=(out[k]||0)+1});return out},a=count(rows),b=count(previousRows),keys=[...new Set([...Object.keys(a),...Object.keys(b)])],diff=keys.map(k=>({name:k,delta:(a[k]||0)-(b[k]||0),today:a[k]||0,previous:b[k]||0})).sort((x,y)=>Math.abs(y.delta)-Math.abs(x.delta));return {up:diff.filter(x=>x.delta>0).sort((x,y)=>y.delta-x.delta)[0]||null,down:diff.filter(x=>x.delta<0).sort((x,y)=>x.delta-y.delta)[0]||null}}
  function hotTrend(current,previous,{lowerIsBetter=false}={}){current=Number(current)||0;previous=Number(previous)||0;if(current===previous)return {text:'→ tetap',cls:'flat',delta:0};const delta=current-previous,arrow=delta>0?'↑':'↓',pct=previous?Math.round(Math.abs(delta)/previous*100):null,good=lowerIsBetter?delta<0:delta>0;return {text:`${arrow} ${pct===null?'baru':pct+'%'}`,cls:good?'down':'up',delta}}
  function hotDailyTokens(text){return new Set(String(text||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').split(/\s+/).filter(x=>x.length>2&&!hotDailyStopWords.has(x)))}
  function hotDailySimilarity(a,b){const A=hotDailyTokens(a),B=hotDailyTokens(b);if(!A.size||!B.size)return 0;let hit=0;A.forEach(x=>{if(B.has(x))hit++});return hit/(A.size+B.size-hit)}
  function hotDailyPriorityRank(h){const ur=urgencyOf(h),u=ur==='Kritis'?4:ur==='Tinggi'?3:ur==='Sedang'?2:1,se=sentimentOf(h)==='Negatif'?2:sentimentOf(h)==='Campuran'?1:0;return u*100+scoreOf(h)+se*15}
  function hotDailyClusters(rows){const ordered=rows.slice().sort((a,b)=>hotDailyPriorityRank(b)-hotDailyPriorityRank(a)),clusters=[];ordered.forEach(h=>{const text=[h.judul,h.ringkasan,keywordsOf(h).join(' ')].join(' ');let best=null,bestScore=0;clusters.forEach(c=>{const sc=hotDailySimilarity(text,c.seed);if(sc>bestScore){bestScore=sc;best=c}});if(best&&bestScore>=.28){best.rows.push(h);best.seed+=' '+text;if(hotDailyPriorityRank(h)>hotDailyPriorityRank(best.lead))best.lead=h}else clusters.push({lead:h,rows:[h],seed:text})});clusters.forEach(c=>{c.sources=[...new Set(c.rows.map(r=>String(r.sumber||platformOf(r.link)||'').trim()).filter(Boolean))];c.score=Math.max(...c.rows.map(hotDailyPriorityRank))+Math.min(60,(c.rows.length-1)*15)});return clusters.sort((a,b)=>b.score-a.score)}
  function hotMatchIssue(text,rows=hotRowsForDate(Utils.today())){let best=null,score=0;rows.forEach(h=>{const s=hotDailySimilarity(text,[h.judul,h.ringkasan,h.deskripsi].join(' '));if(s>score){score=s;best=h}});return score>=.18?best:null}
  function hotDailyNewSinceSummary(d,rows){if(!d||String(d.ai_status||'')!=='Selesai')return [];const known=new Set((Array.isArray(d.source_ids)?d.source_ids:[]).map(String));return rows.filter(h=>h.id&&!known.has(String(h.id)))}
  function hotDailyShareText(mode='full'){
    const date=Utils.today(),rows=hotRowsForDate(date),prev=hotRowsForDate(hotPreviousDateKey(date)),s=hotDailyStats(rows),ps=hotDailyStats(prev),d=hotDailyState.daily||{},clusters=hotDailyClusters(rows).slice(0,5),lines=[];
    lines.push(`HOT ISSUE HARIAN — ${Utils.formatDate(date)}`);lines.push(`${s.total} isu • ${s.sentiment.Negatif} negatif • ${s.highCritical} tinggi/kritis • ${s.sourceCount} sumber • ${s.needsAction} perlu tindak lanjut`);lines.push(`Dibanding kemarin: total ${hotTrend(s.total,ps.total).text}, negatif ${hotTrend(s.sentiment.Negatif,ps.sentiment.Negatif,{lowerIsBetter:true}).text}`);lines.push('');
    if(d.executive_summary){lines.push('RINGKASAN EKSEKUTIF');lines.push(String(d.executive_summary));lines.push('')}
    if(clusters.length){lines.push('ISU PRIORITAS');clusters.forEach((c,i)=>lines.push(`${i+1}. ${c.lead.judul} — ${urgencyOf(c.lead)} • ${c.rows.length} kemunculan • ${c.sources.length||1} sumber`));lines.push('')}
    if(mode==='full'){
      if(d.daily_analysis){lines.push('ANALISIS HARIAN');lines.push(String(d.daily_analysis));lines.push('')}
      const findings=Array.isArray(d.key_findings)?d.key_findings:[];if(findings.length){lines.push('TEMUAN UTAMA');findings.forEach(x=>lines.push('• '+x));lines.push('')}
      const recs=Array.isArray(d.recommendations)?d.recommendations:[];if(recs.length){lines.push('REKOMENDASI AI (bukan keputusan resmi)');recs.forEach(x=>lines.push('• '+x));lines.push('')}
    }
    lines.push(`Analisis terakhir: ${d.generated_at?Utils.formatDateTime(d.generated_at):'-'}`);return lines.join('\n')
  }
  function hotDailyPrintHtml(){const date=Utils.today(),rows=hotRowsForDate(date),s=hotDailyStats(rows),d=hotDailyState.daily||{},clusters=hotDailyClusters(rows).slice(0,8),findings=Array.isArray(d.key_findings)?d.key_findings:[],recs=Array.isArray(d.recommendations)?d.recommendations:[];return `<h1 class="title">Ringkasan Hot Issue Harian</h1><div class="date">${Utils.esc(Utils.formatDate(date))}</div><div class="section"><h3>Indikator</h3><p>${s.total} isu • ${s.sentiment.Negatif} negatif • ${s.highCritical} tinggi/kritis • ${s.sourceCount} sumber • ${s.needsAction} perlu tindak lanjut</p></div><div class="section"><h3>Ringkasan Eksekutif</h3><p>${Utils.esc(d.executive_summary||'-')}</p></div>${clusters.length?`<div class="section"><h3>Isu Prioritas</h3><ol>${clusters.map(c=>`<li><strong>${Utils.esc(c.lead.judul||'-')}</strong> — ${Utils.esc(urgencyOf(c.lead))}, ${c.rows.length} kemunculan, ${c.sources.length||1} sumber</li>`).join('')}</ol></div>`:''}<div class="section"><h3>Analisis Harian</h3><p>${Utils.esc(d.daily_analysis||'-')}</p></div>${findings.length?`<div class="section"><h3>Temuan Utama</h3><ul>${findings.map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul></div>`:''}${recs.length?`<div class="section"><h3>Rekomendasi AI — bukan keputusan resmi</h3><ul>${recs.map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul></div>`:''}`}
  function hotDailyIntelligenceHtml(){
    const c=hotDailyState.coverage||{},d=hotDailyState.daily||null,total=Number(c.total)||0,analyzed=Number(c.analyzed)||0,pending=Math.max(0,Number(c.pending)||0),today=Utils.today(),todayRows=hotRowsForDate(today),prevRows=hotRowsForDate(hotPreviousDateKey(today)),s=hotDailyStats(todayRows),ps=hotDailyStats(prevRows),todayTotal=s.total,todayAnalyzed=s.analyzed,todayPending=Math.max(0,todayTotal-todayAnalyzed),pct=todayTotal?Math.round(todayAnalyzed/todayTotal*100):100,clusters=hotDailyClusters(todayRows).slice(0,3),newRows=hotDailyNewSinceSummary(d,todayRows),hasDaily=!!(d&&String(d.ai_status||'')==='Selesai');
    const aiStatus=todayPending?`<span class="hot-ai-state processing"><span class="hot-ai-spinner"></span> ${todayAnalyzed}/${todayTotal} dianalisis AI · ${pct}%</span>`:`<span class="hot-ai-state done">✓ ${todayAnalyzed}/${todayTotal} dianalisis AI</span>`;
    const totalTrend=hotTrend(s.total,ps.total,{lowerIsBetter:true}),negativeTrend=hotTrend(s.sentiment.Negatif,ps.sentiment.Negatif,{lowerIsBetter:true}),urgentTrend=hotTrend(s.highCritical,ps.highCritical,{lowerIsBetter:true}),categoryTrend=hotDailyCategoryTrend(todayRows,prevRows);
    const metrics=`<div class="hot-daily-metrics"><div class="hot-daily-metric"><span>Isu Hari Ini</span><strong>${s.total}</strong><small class="hot-trend ${totalTrend.cls}">${totalTrend.text} vs kemarin (${ps.total})</small></div><div class="hot-daily-metric"><span>Sentimen Negatif</span><strong>${s.sentiment.Negatif}</strong><small class="hot-trend ${negativeTrend.cls}">${negativeTrend.text} vs kemarin (${ps.sentiment.Negatif})</small></div><div class="hot-daily-metric"><span>Kritis / Tinggi</span><strong>${s.highCritical}</strong><small class="hot-trend ${urgentTrend.cls}">${urgentTrend.text} vs kemarin (${ps.highCritical})</small></div><div class="hot-daily-metric"><span>Netral / Positif</span><strong>${s.sentiment.Netral} / ${s.sentiment.Positif}</strong><small>${s.sentiment.Campuran} campuran</small></div><div class="hot-daily-metric"><span>Sumber</span><strong>${s.sourceCount}</strong><small>sumber/akun terpantau</small></div><div class="hot-daily-metric"><span>Perlu Tindak Lanjut</span><strong>${s.needsAction}</strong><small>Baru atau Dipantau</small></div></div>`;
    const categoryCompare=(categoryTrend.up||categoryTrend.down)?`<div class="hot-daily-compare"><strong>Tren kategori:</strong> ${categoryTrend.up?`${Utils.esc(categoryTrend.up.name)} ↑ +${categoryTrend.up.delta}`:''}${categoryTrend.up&&categoryTrend.down?' • ':''}${categoryTrend.down?`${Utils.esc(categoryTrend.down.name)} ↓ ${categoryTrend.down.delta}`:''}</div>`:'';
    const top=`${clusters.length?`<div class="hot-top-section"><h4>Top Issue Hari Ini</h4><div class="hot-top-grid">${clusters.map((c,i)=>{const h=c.lead,opd=String(detailOf(h).opd_rekomendasi||'').trim();return `<button class="hot-top-card" type="button" data-hot-open-id="${Utils.esc(h.id)}"><span class="rank">Prioritas ${i+1}</span><strong>${Utils.esc(h.judul||'-')}</strong><div class="hot-top-meta"><span>${Utils.esc(urgencyOf(h))}</span><span>${Utils.esc(sentimentOf(h)||'Netral')}</span><span>${c.rows.length} kemunculan</span><span>${c.sources.length||1} sumber</span>${opd?`<span>${Utils.esc(opd)}</span>`:''}</div></button>`}).join('')}</div></div>`:''}`;
    const toolbar=`<div class="hot-daily-toolbar"><div class="hot-daily-toolbar-left"><span class="hot-daily-meta">Cakupan database: ${analyzed}/${total} selesai AI${d?.generated_at?` • Analisis terakhir ${Utils.esc(Utils.formatDateTime(d.generated_at))}`:''}</span>${hasDaily?'<span class="hot-saved-pill">✓ Ringkasan tersimpan</span>':''}</div><div class="hot-daily-toolbar-actions">${Auth.has('ai.use')?'<button class="btn btn-sm" type="button" data-hot-refresh-daily>↻ Perbarui Analisis</button>':''}<button class="btn btn-sm ${hasDaily?'':'hot-daily-share-disabled'}" type="button" data-hot-copy-daily="short">Copy Ringkas</button><button class="btn btn-sm ${hasDaily?'':'hot-daily-share-disabled'}" type="button" data-hot-copy-daily="full">Copy Lengkap</button><button class="btn btn-sm ${hasDaily?'':'hot-daily-share-disabled'}" type="button" data-hot-pdf-daily>PDF</button><button class="btn btn-sm ${hasDaily?'':'hot-daily-share-disabled'}" type="button" data-hot-wa-daily>WA</button></div></div>`;
    let content='';
    if(hasDaily){
      const findings=Array.isArray(d.key_findings)?d.key_findings:[],recs=Array.isArray(d.recommendations)?d.recommendations:[],priority=Array.isArray(d.priority_issues)?d.priority_issues:[];
      const priorityHtml=priority.length?`<div class="hot-daily-box" style="grid-column:1/-1"><h4>Prioritas AI <span class="hot-recommend-note">klik untuk membuka bukti Hot Issue</span></h4><div class="hot-priority-list">${priority.slice(0,8).map(x=>{const h=hotMatchIssue(x,todayRows);return `<div class="hot-priority-item"><div class="hot-priority-main"><strong>${Utils.esc(x)}</strong>${h?`<small>${Utils.esc(urgencyOf(h))} • ${Utils.esc(sentimentOf(h)||'Netral')} • ${Utils.esc(h.sumber||platformOf(h.link)||'Sumber manual')}</small>`:'<small>Perlu verifikasi sumber</small>'}</div>${h?`<button class="btn btn-sm" type="button" data-hot-open-id="${Utils.esc(h.id)}">Buka Isu</button>`:''}</div>`}).join('')}</div></div>`:'';
      const recHtml=recs.length?`<div class="hot-daily-box"><h4>Rekomendasi AI <span class="hot-recommend-note">bukan keputusan resmi</span></h4><div class="hot-recommend-list">${recs.slice(0,6).map(x=>{const h=hotMatchIssue(x,todayRows);return `<div class="hot-recommend-item"><span class="hot-daily-label-ai">AI</span><div>${Utils.esc(x)}</div>${h&&canEdit()&&!['Dipantau','Dijadikan Brief','Selesai'].includes(statusOf(h))?`<div class="hot-recommend-action"><button class="btn btn-sm" type="button" data-hot-followup-id="${Utils.esc(h.id)}">Jadikan Tindak Lanjut</button></div>`:''}</div>`}).join('')}</div></div>`:'';
      content=`${newRows.length?`<div class="hot-daily-new"><strong>${newRows.length} isu baru belum masuk ringkasan.</strong> AI akan memperbarui ringkasan setelah analisis item baru selesai.</div>`:''}<div class="hot-daily-grid"><div class="hot-daily-box executive"><h4>Ringkasan Eksekutif</h4><p>${Utils.esc(d.executive_summary||'-')}</p></div><div class="hot-daily-box analysis"><h4>Analisis Harian</h4><p>${Utils.esc(d.daily_analysis||'-')}</p></div>${findings.length?`<div class="hot-daily-box"><h4>Temuan Utama</h4><ul>${findings.slice(0,6).map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul></div>`:''}${recHtml}${priorityHtml}</div>`;
    }else if(todayPending){content=`<div class="hot-daily-wait"><span class="hot-ai-spinner"></span> ${todayPending} Hot Issue masih dianalisis di belakang layar. Ringkasan eksekutif akan dibuat otomatis setelah 100% selesai.</div>`}
    else if(todayTotal){content=`<div class="hot-daily-wait"><span class="hot-ai-spinner"></span> Semua isu hari ini sudah dianalisis. AI sedang menyusun Ringkasan Eksekutif dan Analisis Harian.</div>`}
    else content='<div class="hot-daily-wait">Belum ada Hot Issue untuk hari ini. Default tabel tetap menampilkan hari ini dan akan terisi otomatis saat data masuk.</div>';
    return `<section class="hot-daily-intel"><div class="hot-daily-head"><div><h3>Hot Issue Hari Ini</h3><p>${Utils.formatDate(today)} • monitoring keputusan, tren, dan prioritas</p></div><div class="hot-ai-coverage-single"><div class="hot-ai-progress"><span style="width:${Math.max(0,Math.min(100,pct))}%"></span></div>${aiStatus}</div></div>${toolbar}${metrics}${categoryCompare}${top}${content}</section>`
  }
  function bindHotDailyIntelligence(){const root=Utils.q('#hotDailyIntelligence');if(!root)return;Utils.qa('[data-hot-open-id]',root).forEach(btn=>btn.onclick=()=>openById(btn.dataset.hotOpenId));Utils.qa('[data-hot-followup-id]',root).forEach(btn=>btn.onclick=async()=>{const id=btn.dataset.hotFollowupId,h=Store.hotIssueById(id);if(!h)return;if(!confirm(`Tandai “${h.judul}” sebagai Dipantau/Tindak Lanjut?`))return;await updateStatus(id,'Dipantau');renderHotDailyIntelligence()});const refresh=Utils.q('[data-hot-refresh-daily]',root);if(refresh)refresh.onclick=async()=>{if(refresh.disabled)return;refresh.disabled=true;const old=refresh.textContent;refresh.textContent='Memperbarui...';try{const out=await API.call('refreshHotIssueDaily',{date:Utils.today()},{skipQueue:true});applyHotAiMeta(out);Utils.toast(out?.queued?'Analisis AI dilanjutkan di belakang layar.':'Ringkasan harian diperbarui.','success');scheduleHotAiStatusPoll(800)}catch(e){Utils.toast('Gagal memperbarui analisis: '+String(e.message||e),'error')}finally{if(refresh.isConnected){refresh.disabled=false;refresh.textContent=old}}};Utils.qa('[data-hot-copy-daily]',root).forEach(btn=>btn.onclick=()=>Utils.copy(hotDailyShareText(btn.dataset.hotCopyDaily||'full')));const pdf=Utils.q('[data-hot-pdf-daily]',root);if(pdf)pdf.onclick=()=>Utils.printDocument('Ringkasan Hot Issue Harian',hotDailyPrintHtml());const wa=Utils.q('[data-hot-wa-daily]',root);if(wa)wa.onclick=()=>{const url='https://wa.me/?text='+encodeURIComponent(hotDailyShareText('full'));const w=window.open(url,'_blank','noopener');if(!w)Utils.toast('Pop-up WhatsApp diblokir browser.','error')}}
  function renderHotDailyIntelligence(){const box=Utils.q('#hotDailyIntelligence');if(box){box.innerHTML=hotDailyIntelligenceHtml();bindHotDailyIntelligence()}}
  function applyHotAiMeta(out){if(out?.coverage)hotDailyState.coverage=out.coverage;if(out?.daily!==undefined){hotDailyState.daily=out.daily||null;hotHistoryState.loaded=false}renderHotDailyIntelligence()}
  function hotShortDate(date){try{return new Date(String(date)+'T12:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'})}catch{return String(date||'')}}
  function hotDirectionClass(v){return String(v||'Stabil').toLowerCase().replace(/[^a-z]/g,'')||'stabil'}
  function hotTrendPanelHtml(){if(hotTrendState.loading)return `<div class="hot-trend-panel"><div class="hot-panel-loading"><span class="hot-ai-spinner"></span> Membaca intelijen ${hotTrendState.days} hari...</div></div>`;if(hotTrendState.error)return `<div class="hot-trend-panel"><div class="hot-empty-panel">${Utils.esc(hotTrendState.error)}<div style="margin-top:10px"><button class="btn btn-sm" data-hot-trend-refresh>Coba Lagi</button></div></div></div>`;if(!hotTrendState.data)return '<div class="hot-trend-panel"><div class="hot-panel-loading"><span class="hot-ai-spinner"></span> Menyiapkan intelijen Hot Issue...</div></div>';const intel=hotTrendState.data||{},d=intel.trend||{},topics=Array.isArray(d.topics)?d.topics:[],coverage=d.coverage||{},daily=Array.isArray(d.daily_totals)?d.daily_totals:[],alerts=Array.isArray(intel.alerts)?intel.alerts:[],opd=Array.isArray(intel.opd_analytics)?intel.opd_analytics:[],entities=intel.entities||{},cred=intel.credibility||{},life=intel.lifecycle||{},rising=topics.filter(x=>['Naik','Baru'].includes(x.direction)).length,dominant=topics.slice().sort((a,b)=>(b.total||0)-(a.total||0))[0];const entityTop=[...(entities.kecamatan||[]).slice(0,3).map(x=>`Kec. ${x.name} (${x.count})`),...(entities.program||[]).slice(0,3).map(x=>`${x.name} (${x.count})`)];return `<div class="hot-trend-panel"><div class="hot-trend-head"><div><h3>Intelijen Hot Issue ${d.days||hotTrendState.days} Hari</h3><p>${Utils.esc(Utils.formatDate(d.start_date))} – ${Utils.esc(Utils.formatDate(d.end_date))} • semantic clustering, early warning, OPD, sumber, dan entity</p></div><div class="actions"><div class="hot-period-toggle"><button type="button" data-hot-period="7" class="${hotTrendState.days===7?'active':''}">7 Hari</button><button type="button" data-hot-period="30" class="${hotTrendState.days===30?'active':''}">30 Hari</button></div><button class="btn btn-sm" type="button" data-hot-trend-refresh>↻ Refresh</button></div></div><div class="hot-trend-kpis"><div class="hot-trend-kpi"><span>Total Isu</span><strong>${Utils.num(coverage.total||0)}</strong></div><div class="hot-trend-kpi"><span>Cakupan AI</span><strong>${Utils.num(coverage.percent||0)}%</strong></div><div class="hot-trend-kpi"><span>Early Warning</span><strong>${alerts.length}</strong></div><div class="hot-trend-kpi"><span>Topik Dominan</span><strong style="font-size:12px;line-height:1.3">${Utils.esc(dominant?.title||'-')}</strong></div></div>${alerts.length?`<div class="hot-top-section"><h4>⚠ Early Warning / Lonjakan Isu</h4><div class="hot-alert-list">${alerts.slice(0,6).map(a=>`<button type="button" class="hot-alert-row ${/kritis/i.test(a.early_warning||'')?'critical':''}" data-hot-trend-open="${Utils.esc(a.lead_id||'')}"><div><strong>${Utils.esc(a.title||'-')}</strong><small>${Utils.num(a.today_count||0)} hari ini • baseline ${Number(a.baseline_avg||0).toFixed(1)}/hari • ${Utils.num(a.source_count||0)} sumber • ${Utils.esc(a.opd_primary||'OPD belum pasti')}</small></div><span class="hot-alert-badge ${/kritis/i.test(a.early_warning||'')?'critical':''}">${Utils.esc(a.early_warning||'Naik')} • ${Utils.num(a.spike_score||0)}</span></button>`).join('')}</div></div>`:''}<div class="hot-trend-grid"><div class="hot-chart-card"><h4>Pergerakan Topik Utama</h4><p>Topik serupa digabung secara semantik; garis menunjukkan kemunculan per hari.</p>${hotTrendLineChartHtml(d)}</div><div class="hot-chart-card"><h4>Volume Hot Issue Harian</h4><p>Total isu masuk pada periode terpilih.</p>${hotTrendVolumeHtml(daily)}</div></div><div class="hot-intel-grid"><div class="hot-intel-panel"><h4>Analitik OPD</h4><div class="hot-intel-list">${opd.slice(0,8).map(x=>`<div class="hot-intel-row"><span>${Utils.esc(x.opd||'-')}<small style="display:block;color:#64748b">${x.high||0} tinggi/kritis • ${x.open||0} belum selesai</small></span><strong>${Utils.num(x.total||0)}</strong></div>`).join('')||'<div class="cell-sub">Belum ada OPD terdeteksi.</div>'}</div></div><div class="hot-intel-panel"><h4>Kredibilitas & Verifikasi</h4><div class="hot-intel-list">${Object.entries(cred).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="hot-intel-row"><span>${Utils.esc(k)}</span><strong>${Utils.num(v)}</strong></div>`).join('')||'<div class="cell-sub">Belum ada data.</div>'}</div></div><div class="hot-intel-panel"><h4>Lifecycle</h4><div class="hot-intel-list">${Object.entries(life).map(([k,v])=>`<div class="hot-intel-row"><span>${Utils.esc(k)}</span><strong>${Utils.num(v)}</strong></div>`).join('')}</div></div><div class="hot-intel-panel"><h4>Entity Dominan</h4><div class="hot-entity-chips">${entityTop.map(x=>`<span class="hot-entity-chip">${Utils.esc(x)}</span>`).join('')||'<span class="cell-sub">Belum cukup entity terdeteksi.</span>'}</div></div></div>${topics.length?`<div class="hot-top-section"><h4>Cluster / Topik Terpantau</h4><div class="hot-topic-list">${topics.slice(0,10).map(t=>`<button type="button" class="hot-topic-row" ${t.lead_id?`data-hot-trend-open="${Utils.esc(t.lead_id)}"`:''}><div><strong>${Utils.esc(t.title||'-')}</strong><small>${Utils.num(t.total||0)} kemunculan • ${Utils.num(t.source_count||0)} sumber • ${Utils.esc(t.opd_primary||'OPD belum pasti')} • confidence ${Utils.num(t.confidence||0)}%</small></div><span class="hot-topic-direction ${hotDirectionClass(t.direction)}">${Utils.esc(t.direction||'Stabil')}${t.change_pct===null||t.change_pct===undefined?'':` ${Number(t.change_pct)>0?'+':''}${Number(t.change_pct)}%`}</span></button>`).join('')}</div></div>`:''}<div class="hot-daily-meta" style="margin-top:10px">Diperbarui ${Utils.esc(Utils.formatDateTime(intel.generated_at||''))}${Number(coverage.pending||0)>0?` • ${coverage.pending} isu masih menunggu enrichment AI.`:''}</div></div>`}
  function hotTrendLineChartHtml(data){const topics=(Array.isArray(data?.topics)?data.topics:[]).slice(0,5),dates=Array.isArray(data?.dates)?data.dates:[];if(!topics.length||dates.length<2)return '<div class="hot-empty-panel">Belum ada rangkaian topik yang cukup untuk grafik.</div>';const W=760,H=260,L=42,R=18,T=18,B=42,pw=W-L-R,ph=H-T-B,max=Math.max(1,...topics.flatMap(t=>(t.series||[]).map(x=>Number(x.count)||0))),xp=i=>L+(pw*(i/(dates.length-1))),yp=v=>T+ph-(Math.max(0,Number(v)||0)/max*ph),grid=[0,.25,.5,.75,1].map(f=>{const y=T+ph-ph*f,val=Math.round(max*f);return `<line class="hot-chart-grid" x1="${L}" y1="${y}" x2="${W-R}" y2="${y}"></line><text class="hot-chart-axis" x="${L-8}" y="${y+3}" text-anchor="end">${val}</text>`}).join(''),xlabels=dates.map((d,i)=>`<text class="hot-chart-axis" x="${xp(i)}" y="${H-15}" text-anchor="middle">${Utils.esc(hotShortDate(d))}</text>`).join(''),series=topics.map((t,si)=>{const map=new Map((t.series||[]).map(x=>[String(x.date),Number(x.count)||0])),vals=dates.map(d=>map.get(String(d))||0),pts=vals.map((v,i)=>`${xp(i)},${yp(v)}`).join(' '),dots=vals.map((v,i)=>`<circle class="hot-topic-dot s${si}" cx="${xp(i)}" cy="${yp(v)}" r="3.5"><title>${Utils.esc(t.title||'Topik')} • ${Utils.esc(hotShortDate(dates[i]))}: ${v}</title></circle>`).join('');return `<polyline class="hot-topic-series s${si}" points="${pts}"></polyline>${dots}`}).join(''),legend=topics.map((t,i)=>`<span title="${Utils.esc(t.title||'')}"><i class="s${i}"></i>${Utils.esc(String(t.title||'').slice(0,42))}</span>`).join('');return `<div class="hot-topic-chart-wrap"><svg class="hot-topic-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik tren topik 7 hari">${grid}${xlabels}${series}</svg></div><div class="hot-topic-legend">${legend}</div>`}
  function hotTrendVolumeHtml(rows){rows=Array.isArray(rows)?rows:[];if(!rows.length)return '<div class="hot-empty-panel">Belum ada data volume.</div>';const max=Math.max(1,...rows.map(x=>Number(x.total)||0));return `<div class="hot-volume-bars">${rows.map(x=>{const v=Number(x.total)||0,h=Math.max(v?5:2,Math.round(v/max*100));return `<div class="hot-volume-col"><span class="hot-volume-value">${v}</span><span class="hot-volume-bar" style="height:${h}%"></span><span class="hot-volume-date">${Utils.esc(hotShortDate(x.date))}</span></div>`}).join('')}</div>`}
  function bindHotTrendPanel(){const root=Utils.q('#hotTrendPanel');if(!root)return;const refresh=Utils.q('[data-hot-trend-refresh]',root);if(refresh)refresh.onclick=()=>loadHotTrend(true);Utils.qa('[data-hot-period]',root).forEach(btn=>btn.onclick=()=>{const days=Number(btn.dataset.hotPeriod)||7;if(days===hotTrendState.days)return;hotTrendState.days=days;hotTrendState.loaded=false;loadHotTrend(true)});Utils.qa('[data-hot-trend-open]',root).forEach(btn=>btn.onclick=()=>openById(btn.dataset.hotTrendOpen))}
  function renderHotTrend(){const box=Utils.q('#hotTrendPanel');if(box){box.innerHTML=hotTrendPanelHtml();bindHotTrendPanel()}}
  async function loadHotTrend(force=false){if(hotTrendState.loading||(!force&&hotTrendState.loaded))return;hotTrendState.loading=true;hotTrendState.error='';renderHotTrend();try{const out=await API.call('getHotIssueIntelligence',{end_date:Utils.today(),days:hotTrendState.days},{skipQueue:true});hotTrendState.data=out||null;hotTrendState.loaded=true;const alerts=Array.isArray(out?.alerts)?out.alerts:[];alerts.forEach(a=>(a.ids||[]).forEach(id=>{const h=Store.hotIssueById(id);if(h){h.early_warning=a.early_warning||'';h.spike_score=a.spike_score||0;h.cluster_id=a.cluster_id||'';h.cluster_title=a.title||'';Store.mergeRows('hotIssues',[h])}}));Store.persistCache().catch(()=>{});if(hotViewTab==='list')renderResults()}catch(e){hotTrendState.error='Intelijen Hot Issue belum dapat dimuat: '+String(e.message||e)}finally{hotTrendState.loading=false;renderHotTrend()}}

  function hotWeeklyPanelHtml(){if(hotWeeklyState.loading)return '<div class="hot-trend-panel"><div class="hot-panel-loading"><span class="hot-ai-spinner"></span> Menyusun intelijen mingguan...</div></div>';if(hotWeeklyState.error)return `<div class="hot-empty-panel">${Utils.esc(hotWeeklyState.error)}<div style="margin-top:10px"><button class="btn btn-sm" data-hot-weekly-refresh>Coba Lagi</button></div></div>`;const r=hotWeeklyState.data?.record;if(!r)return '<div class="hot-panel-loading"><span class="hot-ai-spinner"></span> Intelijen mingguan akan dimuat saat tab dibuka.</div>';const st=r.stats_json||{},topics=Array.isArray(r.top_topics)?r.top_topics:[],alerts=Array.isArray(r.alerts)?r.alerts:[],opd=Array.isArray(r.opd_stats)?r.opd_stats:[];return `<div class="hot-trend-panel"><div class="hot-trend-head"><div><h3>Intelijen Mingguan</h3><p>${Utils.formatDate(r.week_start)} – ${Utils.formatDate(r.week_end)} • tersimpan otomatis per minggu</p></div><button class="btn btn-sm" data-hot-weekly-refresh>↻ Refresh</button></div><div class="hot-weekly-kpis"><div class="hot-weekly-kpi"><span>Total Isu</span><strong>${Utils.num(st.total||0)}</strong></div><div class="hot-weekly-kpi"><span>Negatif</span><strong>${Utils.num(st.negative||0)}</strong></div><div class="hot-weekly-kpi"><span>Tinggi/Kritis</span><strong>${Utils.num(st.high||0)}</strong></div><div class="hot-weekly-kpi"><span>Menjadi Aduan</span><strong>${Utils.num(st.complaints||0)}</strong></div></div><div class="hot-intel-panel"><h4>Ringkasan Mingguan</h4><p class="hot-weekly-summary">${Utils.esc(r.summary_text||'-')}</p></div><div class="hot-intel-grid"><div class="hot-intel-panel"><h4>Topik Utama</h4><div class="hot-intel-list">${topics.slice(0,8).map(x=>`<div class="hot-intel-row"><span>${Utils.esc(x.title||'-')}</span><strong>${Utils.num(x.total||0)}</strong></div>`).join('')||'<div class="cell-sub">Belum ada topik.</div>'}</div></div><div class="hot-intel-panel"><h4>OPD Dominan</h4><div class="hot-intel-list">${opd.slice(0,8).map(x=>`<div class="hot-intel-row"><span>${Utils.esc(x.opd||'-')}</span><strong>${Utils.num(x.total||0)}</strong></div>`).join('')||'<div class="cell-sub">Belum ada OPD.</div>'}</div></div></div>${alerts.length?`<div class="hot-top-section"><h4>Peringatan Mingguan</h4><div class="hot-alert-list">${alerts.slice(0,5).map(x=>`<div class="hot-alert-row ${/kritis/i.test(x.early_warning||'')?'critical':''}"><div><strong>${Utils.esc(x.title||'-')}</strong><small>${Utils.esc(x.early_warning||'Naik')} • skor ${Utils.num(x.spike_score||0)}</small></div></div>`).join('')}</div></div>`:''}</div>`}
  function bindHotWeekly(){const root=Utils.q('#hotWeeklyPanel');if(!root)return;const btn=Utils.q('[data-hot-weekly-refresh]',root);if(btn)btn.onclick=()=>loadHotWeekly(true)}
  function renderHotWeekly(){const box=Utils.q('#hotWeeklyPanel');if(box){box.innerHTML=hotWeeklyPanelHtml();bindHotWeekly()}}
  async function loadHotWeekly(force=false){if(hotWeeklyState.loading||(!force&&hotWeeklyState.loaded))return;hotWeeklyState.loading=true;hotWeeklyState.error='';renderHotWeekly();try{hotWeeklyState.data=await API.call('getHotIssueWeeklyIntelligence',{date:Utils.today()},{skipQueue:true});hotWeeklyState.loaded=true}catch(e){hotWeeklyState.error='Intelijen mingguan belum dapat dimuat: '+String(e.message||e)}finally{hotWeeklyState.loading=false;renderHotWeekly()}}
  function historyStatsText(r){let st=r&&r.stats_json;if(typeof st==='string'){try{st=JSON.parse(st)}catch(_e){st={}}}st=st&&typeof st==='object'?st:{};const n=v=>Number(v)||0,total=n(st.total)||(Array.isArray(r?.source_ids)?r.source_ids.length:0),parts=[`${Utils.num(total)} Hot Issue`],neg=n(st.negative)||n(st.sentiment?.Negatif),high=n(st.priority_high);if(neg)parts.push(`${Utils.num(neg)} negatif`);if(high)parts.push(`${Utils.num(high)} prioritas tinggi/kritis`);if(n(st.cluster_total))parts.push(`${Utils.num(n(st.cluster_total))} klaster isu`);if(n(st.source_count))parts.push(`${Utils.num(n(st.source_count))} sumber`);return parts.join(' • ')}
  function hotHistoryPanelHtml(){if(hotHistoryState.loading)return '<div class="hot-history-panel"><div class="hot-panel-loading"><span class="hot-ai-spinner"></span> Membuka arsip ringkasan...</div></div>';if(hotHistoryState.error)return `<div class="hot-history-panel"><div class="hot-empty-panel">${Utils.esc(hotHistoryState.error)}<div style="margin-top:10px"><button class="btn btn-sm" data-hot-history-refresh>Coba Lagi</button></div></div></div>`;const rows=hotHistoryState.rows||[];return `<div class="hot-history-panel"><div class="hot-history-head"><div><h3>Arsip Ringkasan Eksekutif Harian</h3><p>Setiap ringkasan AI yang selesai disimpan per tanggal di database dan dapat dibuka kembali.</p></div><div class="actions"><span class="hot-saved-pill">✓ Tersimpan otomatis per hari</span><button class="btn btn-sm" data-hot-history-refresh>↻ Refresh</button></div></div>${rows.length?`<div class="hot-history-list">${rows.map(r=>`<article class="hot-history-card"><div class="hot-history-date"><strong>${Utils.esc(Utils.formatDate(r.date))}</strong><span>${r.generated_at?`Dibuat ${Utils.esc(Utils.formatDateTime(r.generated_at))}`:'Tersimpan'}</span></div><div><div class="hot-history-summary">${Utils.esc(r.executive_summary||'-')}</div><div class="hot-history-stats">${Utils.esc(historyStatsText(r))}</div></div><div class="hot-history-actions"><button class="btn btn-sm" type="button" data-hot-history-open="${Utils.esc(r.date)}">Buka</button></div></article>`).join('')}</div><div class="hot-history-pager"><span>${Utils.num(hotHistoryState.total)} ringkasan tersimpan • Halaman ${hotHistoryState.page}/${hotHistoryState.total_pages}</span><div class="actions"><button class="btn btn-sm" data-hot-history-page="${hotHistoryState.page-1}" ${hotHistoryState.page<=1?'disabled':''}>‹ Sebelumnya</button><button class="btn btn-sm" data-hot-history-page="${hotHistoryState.page+1}" ${hotHistoryState.page>=hotHistoryState.total_pages?'disabled':''}>Berikutnya ›</button></div></div>`:'<div class="hot-empty-panel">Belum ada arsip ringkasan harian. Ringkasan akan tersimpan otomatis setelah seluruh Hot Issue pada hari tersebut selesai dianalisis AI.</div>'}</div>`}
  function openHotHistory(date){const r=(hotHistoryState.rows||[]).find(x=>String(x.date)===String(date));if(!r)return;const findings=Array.isArray(r.key_findings)?r.key_findings:[],recs=Array.isArray(r.recommendations)?r.recommendations:[],priority=Array.isArray(r.priority_issues)?r.priority_issues:[];Utils.modal('Ringkasan Hot Issue — '+Utils.formatDate(r.date),`<div class="hot-history-modal brief-detail"><div class="brief-detail-panel"><h3>Ringkasan Eksekutif</h3><p class="brief-detail-copy">${Utils.esc(r.executive_summary||'-')}</p></div><div class="brief-detail-panel"><h3>Analisis Harian</h3><p class="brief-detail-copy">${Utils.esc(r.daily_analysis||'-')}</p></div>${findings.length?`<div class="brief-detail-panel"><h3>Temuan Utama</h3><ul>${findings.map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul></div>`:''}${priority.length?`<div class="brief-detail-panel"><h3>Isu Prioritas</h3><ul>${priority.map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul></div>`:''}${recs.length?`<div class="brief-detail-panel"><h3>Rekomendasi AI <span class="hot-recommend-note">bukan keputusan resmi</span></h3><ul>${recs.map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul></div>`:''}<div class="cell-sub">${Utils.esc(historyStatsText(r))} • Model ${Utils.esc(r.model||'-')}</div></div>`,`<button class="btn" data-close-modal>Tutup</button><button class="btn btn-primary" id="copyHotHistory">Copy</button>`,'wide');const copy=Utils.q('#copyHotHistory');if(copy)copy.onclick=()=>Utils.copy([`HOT ISSUE — ${Utils.formatDate(r.date)}`,r.executive_summary||'',r.daily_analysis||'',findings.length?'TEMUAN:\n• '+findings.join('\n• '):'',priority.length?'PRIORITAS:\n• '+priority.join('\n• '):'',recs.length?'REKOMENDASI AI:\n• '+recs.join('\n• '):''].filter(Boolean).join('\n\n'))}
  function bindHotHistoryPanel(){const root=Utils.q('#hotHistoryPanel');if(!root)return;const refresh=Utils.q('[data-hot-history-refresh]',root);if(refresh)refresh.onclick=()=>loadHotHistory(true,hotHistoryState.page);Utils.qa('[data-hot-history-open]',root).forEach(btn=>btn.onclick=()=>openHotHistory(btn.dataset.hotHistoryOpen));Utils.qa('[data-hot-history-page]',root).forEach(btn=>btn.onclick=()=>{const page=Number(btn.dataset.hotHistoryPage)||1;if(page>=1&&page<=hotHistoryState.total_pages)loadHotHistory(true,page)})}
  function renderHotHistory(){const box=Utils.q('#hotHistoryPanel');if(box){box.innerHTML=hotHistoryPanelHtml();bindHotHistoryPanel()}}
  async function loadHotHistory(force=false,page=hotHistoryState.page){if(hotHistoryState.loading||(!force&&hotHistoryState.loaded))return;hotHistoryState.loading=true;hotHistoryState.error='';hotHistoryState.page=Math.max(1,Number(page)||1);renderHotHistory();try{const out=await API.call('getHotIssueDailyHistory',{page:hotHistoryState.page,limit:hotHistoryState.limit},{skipQueue:true});hotHistoryState.rows=Array.isArray(out?.rows)?out.rows:[];hotHistoryState.total=Number(out?.total)||0;hotHistoryState.total_pages=Math.max(1,Number(out?.total_pages)||1);hotHistoryState.loaded=true}catch(e){hotHistoryState.error='Arsip ringkasan belum dapat dimuat: '+String(e.message||e)}finally{hotHistoryState.loading=false;renderHotHistory()}}
  function invalidateHotTrendHistory(){hotTrendState.loaded=false;hotWeeklyState.loaded=false;hotHistoryState.loaded=false}

  const importHeaderKey=s=>String(s||'').replace(/^\uFEFF/,'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const HOT_IMPORT_ALIASES={judul:['judul','judul isu','title'],deskripsi:['deskripsi','deskripsi kronologi','kronologi','isi','description'],sumber:['sumber','sumber akun','akun','source'],link:['link','link sumber','url','tautan']};
  function importSourceObject(raw){const indexed={};Object.entries(raw||{}).forEach(([k,v])=>indexed[importHeaderKey(k)]=v);const out={};Object.entries(HOT_IMPORT_ALIASES).forEach(([field,aliases])=>{for(const alias of aliases){const key=importHeaderKey(alias);if(Object.prototype.hasOwnProperty.call(indexed,key)){out[field]=indexed[key];break}}});return out}
  const importText=(v,max=20000)=>String(v??'').trim().slice(0,max);
  function canonicalImportUrl(v){let s=String(v||'').trim().toLowerCase();if(!s)return'';try{const u=new URL(s);['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','gclid'].forEach(k=>u.searchParams.delete(k));u.hash='';return u.toString().replace(/\/$/,'')}catch{return s.replace(/\/$/,'')}}
  const importTitleKey=v=>String(v||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  function importDuplicateKeys(r){const out=[],u=canonicalImportUrl(r.link),t=importTitleKey(r.judul);if(u)out.push('L|'+u);if(t&&r.tanggal)out.push('T|'+r.tanggal+'|'+t);return out}
  function normalizeImportRecord(raw,row){const x=importSourceObject(raw),errors=[],judul=importText(x.judul,500),deskripsi=importText(x.deskripsi,20000),sumber=importText(x.sumber,300),link=importText(x.link,2000);if(!judul)errors.push('Judul wajib');if(!deskripsi)errors.push('Deskripsi wajib');const record={id:Utils.id('HOT'),tanggal:Utils.today(),judul,deskripsi,sumber,link,status:'Baru',sentimen:'',kategori:'',urgensi:'',ringkasan:'',rekomendasi_ai:'',ai_detail:'',ai_status:'',_import_row:row};return {row,record,errors,duplicate:false}}
  function detectCsvDelimiter(text){const first=String(text||'').replace(/^\uFEFF/,'').split(/\r?\n/,1)[0]||'';const commas=(first.match(/,/g)||[]).length,semis=(first.match(/;/g)||[]).length,tabs=(first.match(/\t/g)||[]).length;return tabs>Math.max(commas,semis)?'\t':semis>commas?';':','}
  function parseCsvRows(text){text=String(text||'').replace(/^\uFEFF/,'');const delimiter=detectCsvDelimiter(text),rows=[],row=[],push=()=>{rows.push(row.splice(0,row.length))};let cell='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'&&text[i+1]==='"'){cell+='"';i++}else if(c==='"')quoted=false;else cell+=c;continue}if(c==='"'){quoted=true;continue}if(c===delimiter){row.push(cell);cell='';continue}if(c==='\n'){row.push(cell.replace(/\r$/,''));cell='';push();continue}cell+=c}row.push(cell.replace(/\r$/,''));if(row.some(v=>String(v).trim())||!rows.length)push();const headers=(rows.shift()||[]).map(x=>String(x||'').trim());return rows.filter(r=>r.some(v=>String(v||'').trim())).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??''])))}
  function ensureSheetJs(){if(window.XLSX)return Promise.resolve(window.XLSX);if(xlsxLoader)return xlsxLoader;xlsxLoader=new Promise((resolve,reject)=>{const s=document.createElement('script'),timer=setTimeout(()=>{s.remove();xlsxLoader=null;reject(new Error('Library Excel terlambat dimuat. Gunakan CSV atau coba lagi saat koneksi stabil.'))},20000);s.src='https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';s.async=true;s.onload=()=>{clearTimeout(timer);window.XLSX?resolve(window.XLSX):(xlsxLoader=null,reject(new Error('Parser Excel gagal dimuat.')))};s.onerror=()=>{clearTimeout(timer);xlsxLoader=null;reject(new Error('Parser Excel tidak dapat dimuat. CSV tetap dapat digunakan.'))};document.head.appendChild(s)});return xlsxLoader}
  async function parseHotImportFile(file,{signal,onProgress}={}){
    if(!file)throw new Error('Pilih file terlebih dahulu.');if(file.size>HOT_IMPORT_MAX_BYTES)throw new Error('Ukuran file maksimal 8 MB.');
    const ext=(file.name.split('.').pop()||'').toLowerCase();let rows=[];
    if(ext==='pdf')return {...await HotPdfImport.read(file,{signal,onProgress}),kind:'pdf'};
    if(ext==='csv')rows=parseCsvRows(await file.text());
    else if(['xlsx','xls'].includes(ext)){const XLSX=await ensureSheetJs(),wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:true}),sheetName=wb.SheetNames.find(n=>String(n).trim().toLowerCase()==='hot_issue')||wb.SheetNames[0];if(!sheetName)throw new Error('Workbook tidak memiliki sheet.');rows=XLSX.utils.sheet_to_json(wb.Sheets[sheetName],{defval:'',raw:true})}
    else throw new Error('Format harus .pdf, .xlsx, .xls, atau .csv.');
    if(!rows.length)throw new Error('File tidak memiliki data.');if(rows.length>HOT_IMPORT_MAX_ROWS)throw new Error(`Maksimal ${HOT_IMPORT_MAX_ROWS} baris per sekali impor.`);
    return {kind:'sheet',records:rows};
  }
  function pdfImportDuplicateKeys(r){return ['P|'+Utils.toDateKey(r.tanggal)+'|'+importTitleKey(r.judul)+'|'+importTitleKey(r.sumber)]}
  function markHotImportDuplicates(items,isPdf=false){
    const keysFor=isPdf?pdfImportDuplicateKeys:importDuplicateKeys,existing=new Set(),within=new Set();
    (Store.hotIssues||[]).forEach(r=>keysFor(r).forEach(k=>existing.add(k)));
    items.forEach(item=>{item.duplicate=false;if(item.errors.length)return;const keys=keysFor(item.record);item.duplicate=keys.some(k=>existing.has(k)||within.has(k));if(!item.duplicate)keys.forEach(k=>within.add(k))});return items;
  }
  function prepareHotImportRows(rawRows,pdf=null){
    const items=rawRows.map((raw,i)=>{const item=normalizeImportRecord(raw,pdf?i+1:i+2);item.selected=true;
      if(pdf){item.record.tanggal=pdf.date||Utils.today();item.page=raw._pdf_page;item.number=raw._pdf_number;item.section=raw._pdf_section;item.warnings=raw._pdf_warnings||[];item.sentiment=raw._pdf_sentiment||''}return item});
    return markHotImportDuplicates(items,!!pdf);
  }
  const importCounts=()=>{const items=hotImportState.items||[];return {total:items.length,valid:items.filter(x=>x.selected!==false&&!x.errors.length&&!x.duplicate).length,duplicate:items.filter(x=>x.duplicate).length,error:items.filter(x=>x.errors.length).length}};
  function hotImportValidation(item) {
    if(item.errors.length) return `<span class="hot-import-status error">${Utils.esc(item.errors.join(', '))}</span>`;
    if(item.duplicate) return '<span class="hot-import-status warn">Duplikat — dilewati</span>';
    return '<span class="hot-import-status ok">Siap</span>';
  }
  function hotImportPreviewHtml(){
    const counts=importCounts(), pdf=!!hotImportState.pdf;
    const items=pdf ? hotImportState.items : hotImportState.items.slice(0,50);
    const summary=[['total','Total',''],['valid','Dipilih / Siap','ok'],['duplicate','Duplikat','warn'],['error','Error','error']];
    const stats=`<div class="hot-import-summary">${summary.map(([key,label,style])=>`<div class="hot-import-stat ${style}"><span>${label}</span><strong data-hot-import-count="${key}">${counts[key]}</strong></div>`).join('')}</div>`;
    if(!items.length) return stats+'<div class="empty" style="padding:20px">Pilih file untuk melihat pratinjau.</div>';
    const rows=items.map((item,index)=>{
      const {record}=item;
      const origin=pdf ? `Hal. ${item.page}<br>No. ${item.number}` : item.row;
      const meta=pdf ? `<span class="hot-pdf-meta">${Utils.esc(HotPdfImport.SECTIONS[item.section]||'')}${item.sentiment?' · '+Utils.esc(item.sentiment):''}</span>` : '';
      const pick=pdf ? `<td><input class="hot-pdf-select" type="checkbox" data-hot-pdf-pick="${index}" aria-label="Pilih isu ${item.number}"></td>` : '';
      const warnings=(item.warnings||[]).map(text=>`<span class="hot-pdf-warning">${Utils.esc(text)}</span>`).join('');
      return `<tr>${pick}<td>${origin}</td><td class="hot-pdf-title"><strong>${Utils.esc(record.judul||'-')}</strong>${meta}<details class="hot-import-description" data-hot-import-description="${index}"><summary>Edit deskripsi</summary></details></td><td>${Utils.esc(record.sumber||'-')}</td><td>${record.link?`<span class="cell-sub">${Utils.esc(record.link.slice(0,70))}</span>`:'-'}</td><td><span data-hot-import-validation="${index}">${hotImportValidation(item)}</span>${warnings}</td></tr>`;
    }).join('');
    const selectAll=pdf ? '<th><input type="checkbox" class="hot-pdf-select" id="hotPdfSelectAll" aria-label="Pilih semua isu"></th>' : '';
    const limit=!pdf&&counts.total>50 ? `<div class="file-note" style="margin-top:7px">Pratinjau 50 dari ${counts.total} data.</div>` : '';
    return `${stats}<div class="hot-import-preview"><table><thead><tr>${selectAll}<th>${pdf?'Asal':'Baris'}</th><th>Judul / Deskripsi</th><th>Sumber</th><th>Link</th><th>Validasi</th></tr></thead><tbody>${rows}</tbody></table></div>${limit}`;
  }
  function downloadHotTemplate(){const sample=['Contoh isu pelayanan publik','Tuliskan isi atau kronologi singkat.','TikTok / Instagram / Media Online / Aduan','https://contoh.id/sumber'];Utils.exportXls('TEMPLATE_IMPORT_HOT_ISSUE.xls',{HOT_ISSUE:[HOT_IMPORT_FIELDS,sample]});Utils.toast('Template Hot Issue diunduh','success')}
  function csvEscape(v){const s=String(v??'');return /[",\n\r;]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
  function downloadHotCsvTemplate(){const sample=['Contoh isu pelayanan publik','Tuliskan isi atau kronologi singkat.','TikTok / Instagram / Media Online / Aduan','https://contoh.id/sumber'];Utils.download('TEMPLATE_IMPORT_HOT_ISSUE.csv','\uFEFF'+[HOT_IMPORT_FIELDS,sample].map(r=>r.map(csvEscape).join(',')).join('\r\n'),'text/csv;charset=utf-8');Utils.toast('Template CSV Hot Issue diunduh','success')}
  function updateHotImportControls(box) {
    const counts=importCounts(), busy=hotImportState.busy||hotImportState.loading;
    const button=Utils.q('#runHotImport');
    if(button){
      button.disabled=!!busy||!counts.valid;
      button.textContent=hotImportState.loading?'Membaca…':hotImportState.busy?'Mengimpor…':counts.valid?`Impor ${counts.valid} Data`:'Impor';
    }
    Utils.qa('[data-hot-import-count]',box).forEach(el=>{el.textContent=counts[el.dataset.hotImportCount]});
    Utils.qa('[data-hot-import-validation]',box).forEach(el=>{
      const status=hotImportValidation(hotImportState.items[Number(el.dataset.hotImportValidation)]);
      if(el.innerHTML!==status) el.innerHTML=status;
    });
    let ready=0, picked=0;
    Utils.qa('[data-hot-pdf-pick]',box).forEach(el=>{
      const item=hotImportState.items[Number(el.dataset.hotPdfPick)];
      const valid=!item.errors.length&&!item.duplicate;
      el.disabled=!!busy||!valid;
      el.checked=valid&&item.selected!==false;
      if(valid) ready++;
      if(el.checked) picked++;
    });
    const all=Utils.q('#hotPdfSelectAll',box);
    if(all){all.disabled=!!busy||!ready;all.checked=!!ready&&ready===picked;all.indeterminate=picked>0&&picked<ready}
  }
  function renderHotImportPreview(){
    const box=Utils.q('#hotImportPreview');
    if(!box) return;
    box.innerHTML=hotImportPreviewHtml();
    updateHotImportControls(box);
    Utils.qa('[data-hot-pdf-pick]',box).forEach(el=>el.onchange=()=>{
      hotImportState.items[Number(el.dataset.hotPdfPick)].selected=el.checked;
      updateHotImportControls(box);
    });
    const all=Utils.q('#hotPdfSelectAll',box);
    if(all) all.onchange=()=>{
      hotImportState.items.forEach(item=>{item.selected=all.checked});
      updateHotImportControls(box);
    };
    const importState=hotImportState;
    Utils.qa('[data-hot-import-description]',box).forEach(details=>{
      const item=importState.items[Number(details.dataset.hotImportDescription)];
      details.ontoggle=()=>{
        if(!details.open||details.querySelector('textarea')||importState.busy||importState!==hotImportState) return;
        const field=document.createElement('textarea');
        field.className='textarea';
        field.maxLength=20000;
        field.setAttribute('aria-label',`Deskripsi ${item.record.judul||'baris '+item.row}`);
        field.placeholder='Deskripsi atau kronologi isu';
        field.value=item.record.deskripsi;
        details.append(field);
        LongTextEditor.mount(field);
        field.oninput=()=>{
          if(importState!==hotImportState||importState.busy) return;
          item.record.deskripsi=importText(field.value);
          const missing=!item.record.deskripsi;
          const message='Deskripsi wajib';
          if(item.errors.includes(message)===missing) return;
          item.errors=item.errors.filter(error=>error!==message);
          if(missing) item.errors.push(message);
          markHotImportDuplicates(importState.allItems,!!importState.pdf);
          updateHotImportControls(box);
        };
      };
    });
  }
  function filterHotPdfImport(){
    if(!hotImportState.pdf||hotImportState.busy)return;
    const section=Utils.q('#hotPdfSection')?.value||'all',date=Utils.q('#hotPdfDate')?.value;
    if(date){hotImportState.allItems.forEach(x=>x.record.tanggal=date);markHotImportDuplicates(hotImportState.allItems,true)}
    hotImportState.items=hotImportState.allItems.filter(x=>section==='all'||x.section===section);renderHotImportPreview();
  }
  function stopHotImportRead(){hotImportReadId++;hotImportReader?.abort();hotImportReader=null;hotImportObserver?.disconnect();hotImportObserver=null}
  async function loadHotImportFile(file){
    if(hotImportState.busy)return;hotImportReader?.abort();const reader=new AbortController(),ticket=++hotImportReadId;hotImportReader=reader;
    const status=Utils.q('#hotImportFileStatus');hotImportState={file:null,rawCount:0,items:[],loading:true};const options=Utils.q('#hotPdfOptions');if(options)options.hidden=true;renderHotImportPreview();
    const active=()=>ticket===hotImportReadId&&!!status?.isConnected&&!reader.signal.aborted;
    if(status)status.textContent='Membaca file…';
    try{
      const out=await parseHotImportFile(file,{signal:reader.signal,onProgress:text=>{if(active())status.textContent=text}});if(!active())return;
      const pdf=out.kind==='pdf'?out:null,allItems=prepareHotImportRows(out.records,pdf);hotImportState={file,rawCount:allItems.length,allItems,items:allItems,pdf,loading:false,busy:false};
      status.textContent=`✓ ${file.name} • ${allItems.length} data dibaca${pdf?' dari '+pdf.numPages+' halaman':''}. Periksa pratinjau sebelum impor.`;
      if(pdf&&options){options.hidden=false;const section=Utils.q('#hotPdfSection'),date=Utils.q('#hotPdfDate');section.innerHTML=Object.entries(pdf.counts).filter(([,n])=>n>0).map(([key,n])=>`<option value="${key}">${Utils.esc(HotPdfImport.SECTIONS[key])} (${n})</option>`).join('')+`<option value="all">Seluruh mention (${allItems.length})</option>`;section.value=pdf.counts.hot?'hot':'all';date.value=pdf.date||Utils.today();section.onchange=filterHotPdfImport;date.onchange=filterHotPdfImport;filterHotPdfImport()}
      else renderHotImportPreview();
    }catch(e){if(!active()||e.name==='AbortError')return;hotImportState={file:null,rawCount:0,items:[],loading:false};status.textContent='⚠ '+String(e.message||e);renderHotImportPreview();Utils.toast(String(e.message||e),'error')}
  }
  function openHotBulkImport(){
    if(!canCreate())return Utils.toast('Anda tidak memiliki hak untuk menambah Hot Issue.','error');
    stopHotImportRead();hotPdfReportCleanup?.();hotImportState={file:null,rawCount:0,items:[]};
    Utils.modal('Impor Hot Issue',`<div class="hot-import-drop" id="hotImportDrop"><strong>Pilih PDF, Excel, atau CSV</strong><span>PDF laporan monitoring dibaca otomatis per kartu. Excel/CSV: Judul, Deskripsi, Sumber, Link. Maksimal 8 MB.</span><input id="hotImportFile" type="file" aria-label="File Hot Issue" accept=".pdf,.xlsx,.xls,.csv,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv" style="margin-top:12px;max-width:100%"></div><div class="actions" style="margin-top:11px"><button class="btn btn-sm" type="button" id="hotImportTemplateExcel">⇩ Download Template Excel</button></div><div id="hotImportFileStatus" class="file-note" role="status" aria-live="polite">Status awal Baru. Analisis AI berjalan setelah penyimpanan. PDF harus memiliki teks, bukan hasil pindai/foto.</div><div id="hotPdfOptions" class="hot-pdf-options" hidden><div class="form-group"><label for="hotPdfSection">Bagian yang diimpor</label><select id="hotPdfSection" class="select"></select></div><div class="form-group"><label for="hotPdfDate">Tanggal isu</label><input id="hotPdfDate" class="input" type="date" required></div><div class="hot-pdf-help">Tanggal mengikuti periode laporan dan dapat diubah. Setiap kartu menjadi satu isu; komentar berbeda pada postingan yang sama tetap dipertahankan. Teks bertanda … diimpor sesuai kutipan pada PDF. File dibaca di perangkat ini.</div></div><div id="hotImportPreview">${hotImportPreviewHtml()}</div>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" type="button" id="runHotImport" disabled>Impor</button>`,'wide');
    const input=Utils.q('#hotImportFile'),drop=Utils.q('#hotImportDrop');input.onchange=()=>loadHotImportFile(input.files?.[0]);
    ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('dragover')}));['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('dragover')}));
    drop.addEventListener('drop',e=>{const f=e.dataTransfer?.files?.[0];if(f)loadHotImportFile(f)});
    Utils.q('#hotImportTemplateExcel').onclick=downloadHotTemplate;Utils.q('#runHotImport').onclick=runHotBulkImport;
    hotImportObserver=new MutationObserver(()=>{if(!input.isConnected)stopHotImportRead()});hotImportObserver.observe(Utils.q('#modalRoot'),{childList:true});
  }
  function hotImportReportCsv(report){const rows=[['jenis','baris','keterangan']];(report?.skipped_rows||[]).forEach(x=>rows.push(['DILEWATI',x.row,x.reason||'Duplikat']));(report?.failed_rows||[]).forEach(x=>rows.push(['GAGAL',x.row,x.error||'Error']));return '\uFEFF'+rows.map(r=>r.map(csvEscape).join(',')).join('\r\n')}
  function showHotImportReport(report,requested){lastHotImportReport=report;const issues=[...(report.skipped_rows||[]).map(x=>({type:'Dilewati',row:x.row,msg:x.reason||'Duplikat'})),...(report.failed_rows||[]).map(x=>({type:'Gagal',row:x.row,msg:x.error||'Error'}))],queued=Number(report.ai_queued)||0;Utils.modal('Impor Hot Issue',`<div class="hot-import-done"><div class="hot-import-done-icon">✓</div><h2>Selesai</h2><p>${Number(report.imported)||0} Hot Issue berhasil diimpor.${queued?` ${queued} data sedang dianalisis AI di belakang layar.`:' AI belum aktif/terkonfigurasi, data tetap tersimpan.'}</p></div><div class="hot-import-summary"><div class="hot-import-stat ok"><span>Berhasil</span><strong>${Number(report.imported)||0}</strong></div><div class="hot-import-stat warn"><span>Dilewati</span><strong>${Number(report.skipped)||0}</strong></div><div class="hot-import-stat error"><span>Gagal</span><strong>${Number(report.failed)||0}</strong></div><div class="hot-import-stat"><span>AI Proses</span><strong>${queued}</strong></div></div>${issues.length?`<div class="hot-import-preview"><table><thead><tr><th>Jenis</th><th>Baris</th><th>Keterangan</th></tr></thead><tbody>${issues.slice(0,30).map(x=>`<tr><td>${Utils.esc(x.type)}</td><td>${x.row}</td><td>${Utils.esc(x.msg)}</td></tr>`).join('')}</tbody></table></div>`:''}`,`${issues.length?'<button class="btn" type="button" id="downloadHotImportReport">⇩ Laporan CSV</button>':''}<button class="btn btn-primary" data-close-modal>Selesai</button>`,'wide');const dl=Utils.q('#downloadHotImportReport');if(dl)dl.onclick=()=>Utils.download(`LAPORAN_IMPORT_HOT_ISSUE_${Utils.today()}.csv`,hotImportReportCsv(lastHotImportReport),'text/csv;charset=utf-8')}
  function showHotPdfImportReport(report){
    hotPdfReportCleanup?.();const failures=new Map(report.failed_rows.map(x=>[String(x.id),x.error]));
    Utils.modal('Impor PDF Hot Issue',`<div class="hot-pdf-report" id="hotPdfReport"><div id="hotPdfReportStatus" role="status" aria-live="polite"></div><div id="hotPdfReportList" class="hot-pdf-report-list"></div></div>`,`<button class="btn" type="button" id="hotPdfReportCsv">⇩ Laporan CSV</button><button class="btn btn-primary" data-close-modal>Tutup</button>`,'wide');
    const root=Utils.q('#hotPdfReport');
    function rows(){return report.accepted.map(item=>{const record=Store.hotIssueById(item.id),pending=API.getBriefSyncState(item.id).length>0||record?._sync_pending;
      const error=failures.get(String(item.id))||(!pending&&!record?'Data belum tersimpan. Pilih dan impor kembali.':'');
      return {...item,state:error?'Gagal':pending?'Menunggu sinkron':'Tersinkron',error};
    }).concat(report.failed_rows.map(x=>({...x,state:'Gagal'})))}
    function render(){
      if(!root.isConnected)return;const list=rows(),synced=list.filter(x=>x.state==='Tersinkron').length,pending=list.filter(x=>x.state==='Menunggu sinkron').length,failed=list.filter(x=>x.state==='Gagal').length;
      Utils.q('#hotPdfReportStatus').innerHTML=`<div class="hot-pdf-progress"><strong>${pending?'Sinkronisasi sedang berjalan':failed?'Impor selesai dengan kendala':'Impor selesai'}</strong><br>${report.accepted.length} isu diterima di perangkat. ${pending?'Antrean tersimpan di perangkat dan dilanjutkan otomatis saat terhubung. Tunggu status Tersinkron untuk memastikan data sudah disimpan di server.':'Status penyimpanan setiap isu tersedia di bawah.'} Analisis AI mengikuti setelah isu tersimpan.</div><div class="hot-import-summary"><div class="hot-import-stat ok"><span>Tersinkron</span><strong>${synced}</strong></div><div class="hot-import-stat warn"><span>Menunggu</span><strong>${pending}</strong></div><div class="hot-import-stat error"><span>Gagal</span><strong>${failed}</strong></div></div>`;
      Utils.q('#hotPdfReportList').innerHTML=list.map(x=>`<div class="hot-pdf-report-row"><span><strong>${Utils.esc(x.title)}</strong><span class="hot-pdf-meta">Hal. ${x.page}, No. ${x.number}${x.error?' · '+Utils.esc(x.error):''}</span></span><span class="hot-import-status ${x.state==='Gagal'?'error':x.state==='Tersinkron'?'ok':'warn'}">${x.state}</span></div>`).join('');
    }
    const onResult=e=>{const d=e.detail||{};if(d.action==='saveHotIssue'&&d.ok===false)failures.set(String(d.id),d.error||'Penyimpanan ditolak');render()};
    window.addEventListener('mwg:crud-result',onResult);const timer=setInterval(render,1000),observer=new MutationObserver(()=>{if(!root.isConnected)hotPdfReportCleanup?.()});observer.observe(Utils.q('#modalRoot'),{childList:true});
    hotPdfReportCleanup=()=>{clearInterval(timer);observer.disconnect();window.removeEventListener('mwg:crud-result',onResult);hotPdfReportCleanup=null};
    Utils.q('#hotPdfReportCsv').onclick=()=>{const data=[['status','halaman','nomor','judul','keterangan'],...rows().map(x=>[x.state,x.page,x.number,x.title,x.error||''])];Utils.download(`LAPORAN_IMPORT_PDF_${Utils.today()}.csv`,'\uFEFF'+data.map(r=>r.map(csvEscape).join(',')).join('\r\n'),'text/csv;charset=utf-8')};render();
  }
  async function runHotPdfImport(){
    const date=Utils.q('#hotPdfDate');if(!date?.reportValidity()||!date.value)return;
    filterHotPdfImport();const candidates=hotImportState.items.filter(x=>x.selected!==false&&!x.errors.length&&!x.duplicate);
    if(!candidates.length)return Utils.toast('Tidak ada isu yang dipilih.','warning');
    const available=Math.max(0,200-API.pendingSimpleCrud());if(candidates.length>available)return Utils.toast(`Antrean masih dapat menampung ${available} isu. Kurangi pilihan atau tunggu sinkronisasi selesai.`,'warning');
    hotImportState.busy=true;renderHotImportPreview();Utils.qa('#hotImportFile, #hotPdfSection, #hotPdfDate, .hot-pdf-select').forEach(el=>el.disabled=true);
    const report={accepted:[],failed_rows:[]},btn=Utils.q('#runHotImport');
    for(const item of candidates){
      const record={...item.record};delete record._import_row;
      const local={...record,created_by:Auth.session?.user?.nama||'',created_at:Utils.isoNow(),updated_at:Utils.isoNow(),ai_status:aiReady()?'Antre':'Menunggu',_lite:false,_sync_pending:true,_sync_error:''};
      const info={id:record.id,title:record.judul,page:item.page,number:item.number};
      try{
        Store.mergeRows('hotIssues',[local]);const result=await API.simpleCrudWrite('saveHotIssue',{record},{collection:'hotIssues',operation:'save',route:'hotissues',id:record.id,previous:null,current:local,silent_render:true,silent_error:true,label:'Impor PDF Hot Issue'});
        if(!result?.queued)throw new Error(result?.error||'Antrean penyimpanan gagal');report.accepted.push(info);item.selected=false;
      }catch(error){report.failed_rows.push({...info,error:String(error.message||error)})}
      if(btn?.isConnected)btn.textContent=`Menyiapkan ${report.accepted.length+report.failed_rows.length}/${candidates.length}…`;
    }
    await Store.persistCache().catch(()=>{});hotImportState.busy=false;hotDailyState.daily=null;invalidateHotTrendHistory();state.status='';state.page=1;
    Utils.closeModal();renderResults();renderHotDailyIntelligence();scheduleHotAiStatusPoll(700);showHotPdfImportReport(report);
  }
  async function runHotBulkImport(){
    if(hotImportState.loading||hotImportState.busy)return;
    if(!canCreate())return Utils.toast('Anda tidak memiliki hak untuk menambah Hot Issue.','error');
    if(hotImportState.pdf)return runHotPdfImport();
    hotImportState.busy=true;renderHotImportPreview();
    try{await runHotSpreadsheetImport()}finally{hotImportState.busy=false;if(Utils.q('#runHotImport'))renderHotImportPreview()}
  }
  function pendingAiRows(){return (Store.hotIssues||[]).filter(h=>aiStatusOf(h)!=='Selesai'||!String(h.source_credibility||detailOf(h).source_credibility||'').trim()||(h.ai_confidence===undefined||h.ai_confidence===null||String(h.ai_confidence)==='')&&!String(detailOf(h).ai_confidence??'').trim()||!String(h.opd_primary||detailOf(h).opd_rekomendasi||'').trim())}
  function shouldPollHotAi(){const c=hotDailyState.coverage;return pendingAiRows().length>0||!c||Number(c.pending||0)>0||(Number(c.today_total||0)>0&&(!hotDailyState.daily||String(hotDailyState.daily.ai_status||'')!=='Selesai'))}
  function scheduleHotAiStatusPoll(delay=3500){clearTimeout(hotAiPollTimer);if(location.hash!=='#hotissues'||!shouldPollHotAi())return;hotAiPollTimer=setTimeout(refreshHotAiStatuses,delay)}
  async function refreshHotAiStatuses(){if(hotAiPollBusy||location.hash!=='#hotissues')return;const pending=pendingAiRows().slice(0,100);hotAiPollBusy=true;try{const out=await API.call('getHotIssueAiStatuses',{ids:pending.map(x=>x.id),date:Utils.today()},{skipQueue:true}),rows=Array.isArray(out?.rows)?out.rows:[];applyHotAiMeta(out);if(rows.length){rows.forEach(r=>{const current=Store.hotIssueById(r.id)||{};Store.mergeRows('hotIssues',[{...current,...r,_lite:current._lite!==false?true:current._lite}])});Store.persistCache().catch(()=>{});hotTrendState.loaded=false;renderResults();if(hotViewTab==='trend'&&Number(hotDailyState.coverage?.pending||0)===0)loadHotTrend(true)}else renderHotDailyIntelligence()}catch(e){}finally{hotAiPollBusy=false;scheduleHotAiStatusPoll(Number(hotDailyState.coverage?.pending||0)>0?5000:9000)}}
  async function runHotSpreadsheetImport(){const candidates=(hotImportState.items||[]).filter(x=>!x.errors.length&&!x.duplicate),btn=Utils.q('#runHotImport');if(!candidates.length)return Utils.toast('Tidak ada data valid untuk diimpor.','warning');if(btn){btn.disabled=true;btn.textContent='Mengimpor...'}try{const records=candidates.map(x=>({...x.record})),out=await API.call('bulkImportHotIssues',{records},{skipQueue:true}),inserted=new Set((out?.inserted_ids||[]).map(String)),queued=new Set((out?.ai_queued_ids||[]).map(String)),saved=candidates.filter(x=>inserted.has(String(x.record.id))).map(x=>{const r={...x.record,_lite:false,_sync_pending:false,ai_status:queued.has(String(x.record.id))?'Antre':'Menunggu'};delete r._import_row;return r});if(saved.length)Store.mergeRows('hotIssues',saved);Store.persistCache().catch(()=>{});if(out?.coverage)hotDailyState.coverage=out.coverage;hotDailyState.daily=null;invalidateHotTrendHistory();state.status='';state.page=1;Utils.closeModal();renderResults();renderHotDailyIntelligence();scheduleHotAiStatusPoll(600);Utils.toast('Selesai • Hot Issue berhasil diimpor','success');showHotImportReport(out||{},candidates.length)}catch(e){if(btn){btn.disabled=false;btn.textContent=`Impor ${candidates.length} Data`}Utils.toast('Impor gagal: '+String(e.message||e),'error')}}

  function hiddenAnalysis(h){const detail=detailOf(h);return `<input type="hidden" name="status" value="${Utils.esc(statusOf(h))}"><input type="hidden" name="sentimen" value="${Utils.esc(sentimentOf(h))}"><input type="hidden" name="kategori" value="${Utils.esc(h.kategori||'')}"><input type="hidden" name="urgensi" value="${Utils.esc(h.urgensi||'')}"><textarea hidden name="ringkasan">${Utils.esc(h.ringkasan||'')}</textarea><textarea hidden name="rekomendasi_ai">${Utils.esc(h.rekomendasi_ai||'')}</textarea><textarea hidden name="ai_detail">${Utils.esc(JSON.stringify(detail))}</textarea><input type="hidden" name="ai_status" value="${Utils.esc(aiStatusOf(h)==='Belum'?'':aiStatusOf(h))}">`}
  function form(h={}){return `<form id="hotForm" class="hot-simple-form" data-listening-cluster="${Utils.esc(h._listening_cluster_id||'')}"><input type="hidden" name="id" value="${Utils.esc(h.id||'')}">${hiddenAnalysis(h)}<div class="form-grid"><div class="form-group"><label>Tanggal *</label><input class="input" type="date" name="tanggal" required value="${Utils.esc(Utils.toDateKey(h.tanggal)||Utils.today())}"></div><div class="form-group"><label>Sumber / Akun</label><input class="input" name="sumber" value="${Utils.esc(h.sumber||'')}" placeholder="Contoh: TikTok, media online, aduan warga"></div><div class="form-group full"><label>Judul Isu *</label><input class="input" name="judul" required value="${Utils.esc(h.judul||'')}" placeholder="Judul singkat dan mudah dicari"></div><div class="form-group full"><label>Deskripsi / Kronologi Singkat *</label><textarea data-text-editor class="textarea" name="deskripsi" required placeholder="Tempel caption, komentar, berita, aduan, atau kronologi inti">${Utils.esc(h.deskripsi||'')}</textarea></div><div class="form-group full"><label>Link Sumber</label><div style="display:flex;gap:8px"><input class="input" type="url" name="link" value="${Utils.esc(h.link||'')}" placeholder="Opsional: Instagram, TikTok, Facebook, YouTube, atau website"><button class="btn btn-soft" type="button" id="reloadHotMetadata">Ambil Data</button></div><div class="file-note" id="hotMetadataStatus">Metadata hanya membantu mengisi kolom kosong dan tidak menghambat penyimpanan.</div></div><div class="form-group full"><div id="hotSimilarBox" class="hot-similar-box empty">Sistem akan memeriksa kemiripan dengan Hot Issue lama secara lokal.</div></div><div class="form-group full"><div class="hot-simple-note"><strong>Input tetap sederhana</strong>Status awal otomatis <b>Baru</b>. Setelah disimpan, analisis AI berjalan otomatis di belakang layar tanpa menahan proses input.</div></div></div></form>`}
  const stopWords=new Set(['yang','dan','atau','dari','untuk','pada','dengan','ini','itu','ada','agar','karena','kami','saya','warga','jember','terkait','mohon','tolong','di','ke','sebagai']);
  const tokens=text=>[...new Set(String(text||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').split(/\s+/).filter(x=>x.length>2&&!stopWords.has(x)))];
  function similarity(a,b){const A=new Set(tokens(a)),B=new Set(tokens(b));if(!A.size||!B.size)return 0;let hit=0;A.forEach(x=>{if(B.has(x))hit++});return hit/(A.size+B.size-hit)}
  function similarIssues(record,excludeId=''){const text=[record.judul,record.deskripsi].join(' ');return (Store.hotIssues||[]).filter(x=>String(x.id)!==String(excludeId)).map(x=>({row:x,score:similarity(text,[x.judul,x.deskripsi,x.ringkasan].join(' '))})).filter(x=>x.score>=.28).sort((a,b)=>b.score-a.score).slice(0,3)}
  function renderSimilar(form){const box=Utils.q('#hotSimilarBox',form);if(!box)return[];const draft=Utils.formData(form),rows=similarIssues(draft,draft.id);if(!rows.length){box.className='hot-similar-box empty';box.textContent='Tidak ditemukan isu lama yang cukup mirip.';return[]}box.className='hot-similar-box';box.innerHTML=`<div class="hot-similar-title">Kemungkinan isu serupa</div>${rows.map(x=>`<div class="hot-similar-item"><strong>${Utils.esc(x.row.judul||'-')}</strong><span>Kemiripan ${Math.round(x.score*100)}% • ${Utils.formatDate(x.row.tanggal)} • ${Utils.esc(x.row.sumber||'-')}</span></div>`).join('')}`;return rows}
  async function ensureFull(id,{silent=false}={}){
    const key=String(id||'');let h=Store.hotIssueById(id);if(!h)return null;if(!h._lite)return h;
    let work=detailInflight.get(key);
    if(!work){
      work=(async()=>{
        let current=Store.hotIssueById(id);if(!current)return null;if(!current._lite)return current;
        try{const cached=await ClientCache.getDetail('hotissue',id),rec=cached?.record;if(rec?.id&&(!current?.updated_at||String(rec.updated_at||'')===String(current.updated_at||''))){rec._lite=false;Store.mergeRows('hotIssues',[rec]);return Store.hotIssueById(id)}}catch{}
        const out=await API.call('getHotIssueDetail',{id},{skipQueue:true}),full=out?.record||out;if(!full?.id)return current;full._lite=false;Store.mergeRows('hotIssues',[full]);ClientCache.setDetail('hotissue',id,full).catch(()=>{});return Store.hotIssueById(id)||full;
      })();
      detailInflight.set(key,work);
      work.finally(()=>{if(detailInflight.get(key)===work)detailInflight.delete(key)}).catch(()=>{});
    }
    try{return await work}catch(e){if(!silent)Utils.toast('Detail Hot Issue gagal dimuat: '+e.message,'error');return Store.hotIssueById(id)||h||null}
  }
  function prefetch(id){return ensureFull(id,{silent:true})}
  async function openById(id){let h=Store.hotIssueById(id);if(!h)return Utils.toast('Hot Issue tidak ditemukan.','error');if(!h._lite)return openForm(h);Utils.modal('Edit Hot Issue',`<div class="brief-detail-hero"><div class="brief-detail-icon">🔥</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.esc(h.id||'HOT ISSUE')}</div><h2>${Utils.esc(h.judul||'Hot Issue')}</h2><div class="cell-sub">Menyiapkan deskripsi lengkap di belakang layar…</div></div></div>`,`<button class="btn" data-close-modal>Batal</button>`,'small');h=await ensureFull(id);if(h)openForm(h)}
  function openForm(h={}){Utils.modal(h.id?'Edit Hot Issue':'Tambah Hot Issue',form(h),`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveHot">Simpan Hot Issue</button>`,'wide');const f=Utils.q('#hotForm');if(!f)return;const link=f.elements.link,status=Utils.q('#hotMetadataStatus',f);const loadMetadata=async()=>{const url=String(link.value||'').trim();if(!url){status.textContent='Isi link sumber terlebih dahulu.';return}status.textContent='Mengambil metadata di belakang...';try{const meta=await API.call('fetchMetadata',{url});if(!String(f.elements.judul.value||'').trim())f.elements.judul.value=meta.title||'';if(!String(f.elements.deskripsi.value||'').trim())f.elements.deskripsi.value=meta.caption||meta.description||'';if(!String(f.elements.sumber.value||'').trim())f.elements.sumber.value=meta.source||meta.site_name||meta.author||meta.platform||platformOf(url);status.textContent=`✓ Metadata ${meta.platform||platformOf(url)} siap.`;renderSimilar(f)}catch(e){status.textContent='Metadata tidak tersedia. Data tetap dapat disimpan.'}};Utils.q('#reloadHotMetadata',f).onclick=loadMetadata;link.addEventListener('paste',()=>setTimeout(loadMetadata,100));const check=Utils.debounce(()=>renderSimilar(f),220);f.elements.judul.addEventListener('input',check);f.elements.deskripsi.addEventListener('input',check);renderSimilar(f);f._draftController=FormDraft.attach(f,{entity:'hotissue',recordId:h.id||'new'});Utils.q('#saveHot').onclick=()=>saveForm()}
  function recordFromForm(f,old){const d=Utils.formData(f),now=Utils.isoNow();d.id=d.id||Utils.id('HOT');d.tanggal=Utils.toDateKey(d.tanggal)||Utils.today();d.status=old?statusOf(old):'Baru';d.created_by=old?.created_by||Auth.session.user.nama;d.created_at=old?.created_at||now;d.updated_at=now;d._expected_updated_at=old?.updated_at||'';return d}
  function diffRecord(old,next,fields=[...MANUAL_FIELDS,...AI_FIELDS]){const out={};fields.forEach(k=>{if(comparable(old?.[k])!==comparable(next?.[k]))out[k]=next[k]});return out}
  async function saveForm(){
    const f=Utils.q('#hotForm');if(!f?.reportValidity())return;
    const d0=Utils.formData(f),old=Store.hotIssueById(d0.id),similar=similarIssues(d0,d0.id);
    if(!old&&similar.length&&similar[0].score>=.5&&!confirm(`Ditemukan Hot Issue yang sangat mirip (${Math.round(similar[0].score*100)}%). Tetap simpan sebagai data baru?`))return;
    const btn=Utils.q('#saveHot');if(btn?.disabled)return;if(btn)btn.disabled=true;
    const clusterId=String(f.dataset.listeningCluster||''),d=recordFromForm(f,old),previous=old?JSON.parse(JSON.stringify(old)):null,changes=old?diffRecord(old,d,MANUAL_FIELDS):null;
    if(old&&!Object.keys(changes).length){f._draftController?.clear();Utils.closeModal();Utils.toast('Tidak ada perubahan yang perlu disimpan.','info');return}
    const requiresAi=!old||['judul','deskripsi','sumber','link'].some(k=>Object.prototype.hasOwnProperty.call(changes||{},k));if(requiresAi){d.ai_status=aiReady()?'Antre':'Menunggu';if(old){['sentimen','kategori','urgensi','ringkasan','rekomendasi_ai','ai_detail'].forEach(k=>{d[k]='';changes[k]=''});changes.ai_status=d.ai_status}}const local={...(old||{}),...(old?changes:d),id:d.id,updated_at:d.updated_at,_sync_pending:true,_sync_error:''};
    Store.mergeRows('hotIssues',[local]);Store.persistCache().catch(()=>{});f._draftController?.clear();Utils.closeModal();if(!old){state.status='Baru';state.page=1}renderResults();
    Utils.toast(old?'Perubahan Hot Issue langsung diterapkan • sinkronisasi latar':'Hot Issue langsung ditambahkan • ditampilkan pada tab Baru','success');
    if(old)API.simpleCrudWrite('patchHotIssue',{id:d.id,changes,expected_updated_at:old.updated_at||''},{collection:'hotIssues',operation:'patch',route:'hotissues',id:d.id,previous,current:local,label:'Edit Hot Issue'});
    else {
      API.simpleCrudWrite('saveHotIssue',{record:d},{collection:'hotIssues',operation:'save',route:'hotissues',id:d.id,previous,current:local,label:'Buat Hot Issue',listening_cluster_id:clusterId});
    }
    if(requiresAi){hotDailyState.daily=null;invalidateHotTrendHistory();scheduleHotAiStatusPoll(700)}
  }
  function analysisChanges(out){const a=out?.analysis||out||{},detail=a.detail||{},analyzedAt=a.analyzed_at||out?.analyzed_at||Utils.isoNow(),model=a.model||out?.model||'',fullDetail={...detail,kata_kunci:Array.isArray(a.kata_kunci)?a.kata_kunci:keywordsOf({kata_kunci:a.kata_kunci}),konten_pilar:a.konten_pilar||'Lainnya',skor_prioritas:Number(a.skor_prioritas)||0,model,analyzed_at:analyzedAt,judul_saran:a.judul_saran||'',opd_rekomendasi:a.opd_primary||detail.opd_rekomendasi||'',opd_pendukung:a.opd_support||detail.opd_pendukung||[],source_credibility:a.source_credibility||detail.source_credibility||'',verification_status:a.verification_status||detail.verification_status||'',ai_confidence:Number(a.ai_confidence||detail.ai_confidence)||0,entities:a.entities||detail.entities||{}};return {sentimen:a.sentimen||'',kategori:a.kategori||'',urgensi:a.urgensi||'',ringkasan:a.ringkasan||'',rekomendasi_ai:a.rekomendasi_ai||'',ai_detail:JSON.stringify(fullDetail),ai_status:'Selesai',source_credibility:fullDetail.source_credibility,ai_confidence:fullDetail.ai_confidence,verification_status:fullDetail.verification_status,opd_primary:fullDetail.opd_rekomendasi,opd_support:fullDetail.opd_pendukung,entities_json:fullDetail.entities}}
  async function queueAnalysis(record){if(!aiReady()){const current=Store.hotIssueById(record.id)||record;current.ai_status='Menunggu';Store.mergeRows('hotIssues',[current]);if(location.hash==='#hotissues')renderResults();Utils.toast('Hot Issue tersimpan. Aktifkan Gemini untuk analisis.','warning');return}const current=Store.hotIssueById(record.id)||record,previous=JSON.parse(JSON.stringify(current));current.ai_status='Proses';Store.mergeRows('hotIssues',[current]);Store.persistCache().catch(()=>{});if(location.hash==='#hotissues')renderResults();Utils.toast('Analisis AI berjalan di belakang layar','info');try{const out=await API.call('analyzeHotIssue',{record:current,persist:false},{skipQueue:true}),changes=analysisChanges(out);Object.assign(current,changes,{updated_at:Utils.isoNow(),_sync_pending:true});Store.mergeRows('hotIssues',[current]);Store.persistCache().catch(()=>{});if(location.hash==='#hotissues')renderResults();API.simpleCrudWrite('patchHotIssue',{id:record.id,changes,expected_updated_at:''},{collection:'hotIssues',operation:'patch',route:'hotissues',id:record.id,previous,current,label:'Analisis Hot Issue'});Utils.toast('Analisis Hot Issue selesai','success')}catch(e){current.ai_status='Gagal';current._sync_pending=true;Store.mergeRows('hotIssues',[current]);Store.persistCache().catch(()=>{});if(location.hash==='#hotissues')renderResults();API.simpleCrudWrite('patchHotIssue',{id:record.id,changes:{ai_status:'Gagal'},expected_updated_at:''},{collection:'hotIssues',operation:'patch',route:'hotissues',id:record.id,previous,current,label:'Status AI Hot Issue'});if(API.isSessionError(e)){Utils.toast('Hot Issue tetap tersimpan. Sesi berakhir—login kembali untuk AI.','warning');return}Utils.toast('Hot Issue tetap tersimpan. Analisis AI gagal: '+e.message,'warning')}}
  async function analyzeExisting(id){const h=await ensureFull(id);if(!h)return;if(!aiReady()){Utils.toast('Aktifkan dan isi API key Gemini di Pengaturan.','warning');return}if(!confirm('Jalankan analisis Gemini untuk Hot Issue ini? Kuota AI akan digunakan.'))return;queueAnalysis(h)}
  async function updateStatus(id,status){const h=Store.hotIssueById(id);if(!h)return;if(normalizeStatus(status)==='Sudah Menjadi Aduan'){Utils.toast('Status Sudah Menjadi Aduan hanya dapat dibuat melalui tombol Jadikan Aduan dan wajib memiliki ID Aduan.','warning');renderResults();return}const previous=JSON.parse(JSON.stringify(h)),oldStatus=h.status;h.status=normalizeStatus(status);stampLocalStatusAudit(h,oldStatus,h.status);h.updated_at=Utils.isoNow();h._sync_pending=true;Store.mergeRows('hotIssues',[h]);Store.persistCache().catch(()=>{});renderResults();Utils.toast(`Status menjadi ${h.status} • sinkronisasi latar`,'success');API.simpleCrudWrite('patchHotIssue',{id,changes:{status:h.status},expected_updated_at:previous.updated_at||''},{collection:'hotIssues',operation:'patch',route:'hotissues',id,previous,current:h,label:'Status Hot Issue'})}
  function complaintPayload(h){const d=detailOf(h);return {hot_issue_id:String(h.id||''),judul:String(h.judul||''),deskripsi:String(h.deskripsi||h.ringkasan||''),sumber:String(h.sumber||platformOf(h.link)||''),link:String(h.link||''),lokasi:String(d.lokasi||d.location||d.wilayah||''),opd:String(opdPrimaryOf(h)||d.opd_rekomendasi||''),tipe:String(d.tipe_isu||''),kategori:String(h.kategori||''),urgensi:String(urgencyOf(h)||''),sentimen:String(sentimentOf(h)||'')}}
  function complaintClipboardText(h){const p=complaintPayload(h),lines=[`JUDUL ADUAN\n${p.judul}`,`URAIAN / KRONOLOGI\n${p.deskripsi}`];if(p.lokasi)lines.push(`LOKASI\n${p.lokasi}`);if(p.opd)lines.push(`OPD HASIL DETEKSI AI\n${p.opd}`);if(p.sumber)lines.push(`SUMBER\n${p.sumber}`);if(p.link)lines.push(`LINK SUMBER\n${p.link}`);return lines.join('\n\n')}
  function complaintHandoffUrl(h){const p=complaintPayload(h),raw=JSON.stringify(p),bytes=new TextEncoder().encode(raw);let binary='';bytes.forEach(b=>binary+=String.fromCharCode(b));const encoded=btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');const q=new URLSearchParams();q.set('mwg_source','mediawadulguse');if(p.judul)q.set('mwg_judul',p.judul);if(p.sumber)q.set('mwg_sumber',p.sumber);if(p.link)q.set('mwg_report_url',p.link);if(p.opd)q.set('mwg_opd',p.opd);if(p.lokasi)q.set('mwg_lokasi',p.lokasi);return COMPLAINT_FORM_URL+'?'+q.toString()+'#mwg_autofill='+encoded}
  async function complaintRecordForHandoff(id){let h=Store.hotIssueById(id);if(!h)return null;const enough=()=>h&&!h._lite&&String(h.judul||'').trim()&&String(h.deskripsi||h.ringkasan||'').trim();if(enough())return h;try{const cached=await Promise.race([ClientCache.getDetail('hotissue',id),new Promise(r=>setTimeout(()=>r(null),280))]),rec=cached?.record;if(rec?.id){rec._lite=false;Store.mergeRows('hotIssues',[rec]);h=Store.hotIssueById(id)||rec;if(enough())return h}}catch{}try{const full=await Promise.race([ensureFull(id),new Promise(r=>setTimeout(()=>r(null),900))]);if(full?.id)h=full}catch{}return h}
  async function openComplaintTarget(id,popup){const h=await complaintRecordForHandoff(id);if(!h){try{popup?.close()}catch{}Utils.toast('Data Hot Issue tidak ditemukan. Muat ulang data lalu coba lagi.','error');return null}const payload=complaintPayload(h);if(!String(payload.judul||'').trim()&&!String(payload.deskripsi||'').trim()){try{popup?.close()}catch{}Utils.toast('Data aduan belum lengkap. Buka Detail Hot Issue lalu coba lagi.','warning');return null}const target=complaintHandoffUrl(h);try{if(popup&&!popup.closed)popup.location.replace(target);else window.open(target,'_blank')}catch{window.open(target,'_blank')}Utils.copy(complaintClipboardText(h)).catch(()=>{});return h}
  function complaintCardHtml(h){const pending=complaintPendingInfo(h?.id)||{},startedBy=h?.aduan_started_by||pending.started_by||'-',startedAt=h?.aduan_started_at||pending.started_at||'';if(complaintFinal(h))return `<div class="hot-complaint-card hot-complaint-success"><div class="hot-complaint-head"><div><h3>✓ Sudah Menjadi Aduan</h3><p>Hot Issue ini sudah diteruskan menjadi aduan resmi.</p></div><span class="hot-complaint-badge">✓ Aduan</span></div><div class="hot-complaint-meta"><div><span>ID Aduan</span><strong>${Utils.esc(h.aduan_id||'-')}</strong></div><div><span>Dijadikan Aduan Oleh</span><strong>${Utils.esc(h.aduan_created_by||'-')}</strong></div><div><span>Waktu</span><strong>${h.aduan_created_at?Utils.formatDateTime(h.aduan_created_at):'-'}</strong></div><div><span>Form</span><strong>Wadul Gus'e</strong></div></div><div class="actions" style="margin-top:10px"><button class="btn btn-sm" type="button" data-action="open-complaint-form" data-id="${Utils.esc(h.id)}">↗ Buka Form Aduan</button><button class="btn btn-sm" type="button" data-action="copy-complaint-data" data-id="${Utils.esc(h.id)}">Salin Data</button></div></div>`;if(complaintProcess(h))return `<div class="hot-complaint-card hot-complaint-process"><div class="hot-complaint-head"><div><h3>${h.aduan_pending_id?'⏳ Verifikasi ID Aduan':'⏳ Proses Menjadi Aduan'}</h3><p>${h.aduan_pending_id?'ID Aduan sudah dicatat dan sedang diverifikasi server.':"Form Wadul Gus'e sudah dibuka. Status belum final sampai ID Aduan disimpan."}</p></div><span class="hot-complaint-badge process">Proses</span></div><div class="hot-complaint-meta"><div><span>Dimulai oleh</span><strong>${Utils.esc(startedBy)}</strong></div><div><span>Mulai</span><strong>${startedAt?Utils.formatDateTime(startedAt):'-'}</strong></div>${h.aduan_pending_id?`<div><span>ID menunggu verifikasi</span><strong>${Utils.esc(h.aduan_pending_id)}</strong></div>`:''}</div><div class="actions" style="margin-top:10px"><button class="btn btn-sm btn-primary" type="button" data-action="complaint-confirm-id" data-id="${Utils.esc(h.id)}">Masukkan ID Aduan</button><button class="btn btn-sm" type="button" data-action="open-complaint-form" data-id="${Utils.esc(h.id)}">↗ Buka Form</button><button class="btn btn-sm btn-danger" type="button" data-action="complaint-cancel" data-id="${Utils.esc(h.id)}">Batal Proses</button></div></div>`;return `<div class="hot-complaint-card"><div class="hot-complaint-head"><div><h3>📨 Aduan Wadul Gus'e</h3><p>Hot Issue belum diteruskan menjadi aduan resmi.</p></div><span class="badge badge-gray">Belum Aduan</span></div></div>`}
  function openComplaintConfirm(id){
    const h=Store.hotIssueById(id);if(!h)return;if(complaintFinal(h)){viewFull(id);return}
    const pendingId=String(h.aduan_pending_id||'').trim();
    Utils.modal('Konfirmasi ID Aduan',`<form id="hotComplaintIdForm"><div class="hot-complaint-note"><strong>ID Aduan wajib.</strong><br>ID disimpan lokal terlebih dahulu lalu diverifikasi ke server di belakang layar. Status baru menjadi <b>Sudah Menjadi Aduan</b> setelah server mengonfirmasi ID.</div><div class="form-group" style="margin-top:14px"><label>ID Aduan *</label><input class="input hot-complaint-id-input" name="aduan_id" required maxlength="120" autocomplete="off" value="${Utils.esc(pendingId)}" placeholder="Contoh: TK.Q.2608261234567"></div><div class="file-note">Dijadikan aduan oleh: ${Utils.esc(Auth.session?.user?.nama||'-')}</div></form>`,`<button class="btn" data-close-modal>Nanti</button><button class="btn btn-primary" type="button" id="saveHotComplaintId">✓ Simpan ID Aduan</button>`,'small');
    const btn=Utils.q('#saveHotComplaintId');if(!btn)return;
    btn.onclick=()=>{
      const form=Utils.q('#hotComplaintIdForm');if(!form?.reportValidity())return;const aduanId=String(Utils.formData(form).aduan_id||'').trim();if(!aduanId)return;
      const previous=JSON.parse(JSON.stringify(Store.hotIssueById(id)||h)),now=Utils.isoNow(),rec={...previous,aduan_status:'Verifikasi ID Aduan',aduan_pending_id:aduanId,updated_at:now,_sync_pending:true,_sync_error:''};
      Store.mergeRows('hotIssues',[rec]);Store.persistCache().catch(()=>{});Utils.closeModal();renderResults();Utils.toast('ID Aduan diterima • verifikasi server berjalan di belakang','success');
      API.simpleCrudWrite('finalizeHotIssueComplaint',{id,aduan_id:aduanId},{collection:'hotIssues',operation:'patch',route:'hotissues',id,previous,current:rec,label:'Verifikasi ID Aduan'});
    }
  }

  function openComplaintResume(id){
    const h=Store.hotIssueById(id);if(!h)return;
    if(complaintFinal(h)){viewFull(id);return}
    const pending=complaintPendingInfo(id)||{};
    const startedBy=h.aduan_started_by||pending.started_by||'-';
    const startedAt=h.aduan_started_at||pending.started_at||'';
    const verifying=String(h.aduan_pending_id||'').trim();
    const status=verifying?'Verifikasi ID Aduan':'Proses Menjadi Aduan';

    Utils.modal(
      'Lanjutkan Proses Aduan',
      `<div class="hot-complaint-preview">
        <div class="hot-complaint-note">
          <strong>⏳ Aduan masih dalam proses.</strong><br>
          Hot Issue ini <b>tidak akan memulai aduan baru</b> selama proses belum dibatalkan atau ID Aduan belum final.
          ${verifying
            ? `ID <b>${Utils.esc(verifying)}</b> sedang menunggu verifikasi server.`
            : `Jika pengisian di Wadul Gus'e belum selesai, buka kembali form dan lanjutkan. Setelah berhasil disimpan di Wadul Gus'e, masukkan ID Aduan.`}
        </div>
        <div class="hot-complaint-field"><span>Status</span><strong>${Utils.esc(status)}</strong></div>
        <div class="hot-complaint-field"><span>Dimulai oleh</span><strong>${Utils.esc(startedBy)}</strong>${startedAt?`<p>${Utils.formatDateTime(startedAt)}</p>`:''}</div>
      </div>`,
      `${verifying
        ? `<button class="btn" type="button" data-close-modal>Tutup</button>
           <button class="btn btn-primary" type="button" data-action="complaint-confirm-id" data-id="${Utils.esc(id)}">⏳ Cek / Ubah ID Aduan</button>`
        : `<button class="btn btn-danger" type="button" data-action="complaint-cancel" data-id="${Utils.esc(id)}">Batal Proses</button>
           <button class="btn" type="button" data-action="open-complaint-form" data-id="${Utils.esc(id)}">↗ Buka Kembali Form</button>
           <button class="btn btn-primary" type="button" data-action="complaint-confirm-id" data-id="${Utils.esc(id)}">✓ Masukkan ID Aduan</button>`}`,
      'wide'
    );
  }
  async function openComplaintFlow(id){
    const h=Store.hotIssueById(id);if(!h)return;
    if(h._lite)prefetch(id).catch(()=>{});
    if(complaintFinal(h)){await viewFull(id);return}
    if(complaintProcess(h)){openComplaintResume(id);return}
    const p=complaintPayload(h),helperVersion=String(window.__MWG_AUTOFILL_HELPER__?.version||''),helperMessage=helperVersion?`<b>AutoFill Helper aktif v${Utils.esc(helperVersion)}.</b> Data aduan akan dicoba diisi otomatis.`:`<b>Data aduan dibawa melalui URL.</b> Setelah form Wadul Gus'e terbuka, klik bookmark <b>Isi Aduan MWG</b> untuk mengisi Report URL, Type/Sumber Aduan, Judul, dan Deskripsi.`;
    Utils.modal('Jadikan Aduan',`<div class="hot-complaint-preview"><div class="hot-complaint-note">Klik <b>Buka Form Wadul Gus'e</b>. Form akan <b>langsung dibuka tanpa menunggu Apps Script</b>. Data aduan disalin saat itu juga, sedangkan status proses disinkronkan otomatis di belakang layar.<br><br>${helperMessage}</div><div class="hot-complaint-field"><span>Judul</span><strong>${Utils.esc(p.judul||'-')}</strong></div><div class="hot-complaint-field"><span>Uraian / Kronologi</span><p>${Utils.esc(p.deskripsi||'-')}</p></div>${p.opd?`<div class="hot-complaint-field"><span>OPD hasil deteksi AI</span><strong>${Utils.esc(p.opd)}</strong></div>`:''}${p.lokasi?`<div class="hot-complaint-field"><span>Lokasi</span><strong>${Utils.esc(p.lokasi)}</strong></div>`:''}<div class="hot-complaint-field"><span>Sumber</span><strong>${Utils.esc(p.sumber||'-')}</strong>${p.link?`<p>${Utils.esc(p.link)}</p>`:''}</div></div>`,`<button class="btn" data-close-modal>Batal</button><button class="btn" type="button" id="copyHotComplaintPrepared">Salin Data</button><button class="btn btn-primary" type="button" id="openHotComplaintForm">📨 Buka Form Wadul Gus'e</button>`,'wide');
    Utils.q('#copyHotComplaintPrepared')?.addEventListener('click',()=>Utils.copy(complaintClipboardText(h)));
    const btn=Utils.q('#openHotComplaintForm');
    if(btn)btn.onclick=()=>{
      if(btn.disabled)return;btn.disabled=true;
      const previous=JSON.parse(JSON.stringify(h)),now=Utils.isoNow(),user=Auth.session?.user||{},rec={...h,aduan_status:'Proses Menjadi Aduan',aduan_started_by:h.aduan_started_by||user.nama||'',aduan_started_by_id:h.aduan_started_by_id||user.id||'',aduan_started_at:h.aduan_started_at||now,aduan_form_url:COMPLAINT_FORM_URL,updated_at:now,_sync_pending:true,_sync_error:''};
      const popup=window.open('about:blank','_blank');try{if(popup)popup.opener=null}catch{}
      if(popup){try{popup.document.write('<title>Menyiapkan Aduan...</title><div style="font-family:Arial,sans-serif;padding:28px;color:#6b1738"><b>Menyiapkan data aduan...</b><br><small>Tab akan diarahkan otomatis ke Wadul Gus\'e.</small></div>');popup.document.close()}catch{}}
      Store.mergeRows('hotIssues',[rec]);Store.persistCache().catch(()=>{});
      saveComplaintPending(id,{opened_at:Date.now(),started_by:rec.aduan_started_by||'',started_at:rec.aduan_started_at||now})
      Utils.closeModal();renderResults();
      openComplaintTarget(id,popup).then(full=>{if(full)Utils.toast("Form Wadul Gus'e dibuka • data lengkap dibawa lewat URL",'success')}).catch(()=>{});
      API.simpleCrudWrite('startHotIssueComplaint',{id},{collection:'hotIssues',operation:'patch',route:'hotissues',id,previous,current:rec,silent_error:true,label:'Proses Jadikan Aduan'});
      setTimeout(()=>{const onFocus=()=>{window.removeEventListener('focus',onFocus);setTimeout(()=>{const current=Store.hotIssueById(id);if(current&&!complaintFinal(current))Utils.toast('Proses Aduan masih aktif. Selesaikan form Wadul Gus\'e, lalu klik Lanjutkan Aduan → Masukkan ID Aduan.','info')},450)};window.addEventListener('focus',onFocus)},400)
    }
  }
  async function openComplaintForm(id){const h=Store.hotIssueById(id);if(!h)return;const popup=window.open('about:blank','_blank');try{if(popup)popup.opener=null}catch{}if(!popup){Utils.toast('Popup diblokir browser. Izinkan pop-up untuk membuka form Wadul Gus\'e.','warning');return}try{popup.document.write('<title>Menyiapkan Aduan...</title><div style="font-family:Arial,sans-serif;padding:28px;color:#6b1738"><b>Menyiapkan data aduan...</b><br><small>Mohon tunggu sebentar.</small></div>');popup.document.close()}catch{}const full=await openComplaintTarget(id,popup);if(full)Utils.toast('Form dibuka • data lengkap dibawa lewat URL','success')}
  async function cancelComplaint(id){
    const h=Store.hotIssueById(id);if(!h||complaintFinal(h))return;if(String(h.aduan_pending_id||'').trim()){Utils.toast('ID Aduan sedang diverifikasi. Tunggu verifikasi selesai sebelum membatalkan proses.','warning');return}if(!confirm('Batalkan status proses menjadi aduan? Hot Issue tidak akan dihapus.'))return;
    const previous=JSON.parse(JSON.stringify(h)),rec={...h,aduan_status:'',aduan_started_by:'',aduan_started_by_id:'',aduan_started_at:'',aduan_pending_id:'',updated_at:Utils.isoNow(),_sync_pending:true,_sync_error:''};
    Store.mergeRows('hotIssues',[rec]);Store.persistCache().catch(()=>{});clearComplaintPending(id);Utils.closeModal();renderResults();Utils.toast('Proses aduan dibatalkan • sinkronisasi di belakang','success');
    API.simpleCrudWrite('cancelHotIssueComplaint',{id},{collection:'hotIssues',operation:'patch',route:'hotissues',id,previous,current:rec,silent_error:true,label:'Batal Proses Aduan'});
  }
  function workflowCardHtml(h){const life=lifecycleOf(h),progress=Math.max(0,Math.min(100,Number(h.followup_progress)||0));return `<div class="hot-workflow-card"><div class="hot-workflow-head"><div><h3>Alur Tindak Lanjut</h3><p>${Utils.esc(life)} • progres ${progress}%</p></div>${canEdit()?`<button class="btn btn-sm" data-action="hot-workflow" data-id="${Utils.esc(h.id)}">Kelola</button>`:''}</div><div class="hot-progress-track"><span style="width:${progress}%"></span></div><div class="hot-workflow-meta"><div><span>PIC</span><strong>${Utils.esc(h.pic||'-')}</strong></div><div><span>Deadline</span><strong>${h.followup_deadline?Utils.formatDate(h.followup_deadline):'-'}</strong></div><div><span>Status</span><strong>${Utils.esc(life)}</strong></div></div>${h.followup_note?`<div class="brief-detail-copy" style="margin-top:10px">${LongTextEditor.render(h.followup_note)}</div>`:''}</div>`}
  function entityChipsHtml(h){const e=entitiesOf(h),chips=[];Object.entries(e||{}).forEach(([k,v])=>{(Array.isArray(v)?v:[v]).filter(Boolean).slice(0,4).forEach(x=>chips.push(`${k}: ${x}`))});return chips.length?`<div class="hot-entity-chips">${chips.slice(0,12).map(x=>`<span class="hot-entity-chip">${Utils.esc(x)}</span>`).join('')}</div>`:''}
  async function openWorkflow(id){if(StaffRoster.canView())await StaffRoster.ensure().catch(()=>{});const h=await ensureFull(id);if(!h)return;const accounts=Store.accountOptions().map(x=>x.nama);Utils.modal('Kelola Tindak Lanjut Hot Issue',`<form id="hotWorkflowForm"><div class="form-grid"><div class="form-group"><label>Status *</label><select class="select" name="lifecycle_status">${['Baru','Dianalisis','Dipantau','Tindak Lanjut','Selesai','Arsip'].map(x=>`<option ${lifecycleOf(h)===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group"><label>PIC</label><input class="input" name="pic" list="hotPicList" value="${Utils.esc(h.pic||'')}"><datalist id="hotPicList">${accounts.map(x=>`<option value="${Utils.esc(x)}"></option>`).join('')}</datalist></div><div class="form-group"><label>OPD Utama</label><input class="input" name="opd_primary" value="${Utils.esc(opdPrimaryOf(h)||'')}" placeholder="Bisa dikoreksi operator"></div><div class="form-group"><label>OPD Pendukung</label><input class="input" name="opd_support" value="${Utils.esc(opdSupportOf(h).join(', '))}" placeholder="Pisahkan dengan koma"></div><div class="form-group"><label>Deadline</label><input class="input" type="date" name="followup_deadline" value="${Utils.esc(Utils.toDateKey(h.followup_deadline)||'')}"></div><div class="form-group"><label>Progres (%)</label><input class="input" type="number" min="0" max="100" name="followup_progress" value="${Math.max(0,Math.min(100,Number(h.followup_progress)||0))}"></div><div class="form-group full"><label>Catatan Tindak Lanjut</label><textarea data-text-editor class="textarea" name="followup_note" placeholder="Hasil verifikasi, koordinasi, tindak lanjut, atau catatan penting">${Utils.esc(h.followup_note||'')}</textarea></div></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveHotWorkflow">Simpan</button>`,'wide');const btn=Utils.q('#saveHotWorkflow');if(btn)btn.onclick=async()=>{const f=Utils.q('#hotWorkflowForm');if(!f?.reportValidity())return;if(btn.disabled)return;btn.disabled=true;const d=Utils.formData(f),previous=cloneSafe(Store.hotIssueById(id)||h),local={...previous,...d,followup_progress:Math.max(0,Math.min(100,Number(d.followup_progress)||0)),opd_support:String(d.opd_support||'').split(',').map(x=>x.trim()).filter(Boolean),updated_at:Utils.isoNow(),_sync_pending:true};if(String(previous.lifecycle_status||'')!==String(local.lifecycle_status||''))stampLocalStatusAudit(local,previous.lifecycle_status,local.lifecycle_status);if(local.lifecycle_status==='Selesai')local.status='Selesai';else if(['Dipantau','Tindak Lanjut'].includes(local.lifecycle_status))local.status='Dipantau';Store.mergeRows('hotIssues',[local]);Store.persistCache().catch(()=>{});Utils.closeModal();renderResults();Utils.toast('Tindak lanjut diperbarui • sinkronisasi latar','success');API.simpleCrudWrite('updateHotIssueWorkflow',{id,...d},{collection:'hotIssues',operation:'patch',route:'hotissues',id,previous,current:local,label:'Tindak Lanjut Hot Issue'})}}
  async function openEvidence(id){Utils.modal('Evidence Center',`<div class="hot-panel-loading"><span class="hot-ai-spinner"></span> Mencari sumber/isu yang semantik serupa...</div>`,`<button class="btn" data-close-modal>Tutup</button>`,'wide');try{const out=await API.call('getHotIssueEvidence',{id,days:30},{skipQueue:true}),rows=Array.isArray(out?.rows)?out.rows:[];const body=`<div class="hot-complaint-note"><strong>${rows.length} evidence/isu terkait ditemukan.</strong><br>Kemiripan dihitung dari judul, ringkasan, kategori, OPD, keyword, dan entity. Tetap verifikasi sumber asli sebelum mengambil keputusan.</div><div class="hot-evidence-list" style="margin-top:12px">${rows.map(r=>`<div class="hot-evidence-item"><div class="hot-evidence-item-head"><div><strong>${Utils.esc(r.judul||'-')}</strong><small>${Utils.formatDate(r.tanggal)} • ${Utils.esc(r.sumber||'-')} • kemiripan ${Utils.num(r.similarity||0)}% • ${Utils.esc(r.source_credibility||'')}</small></div>${r.link?`<button class="btn btn-sm" data-action="open-link" data-url="${Utils.esc(r.link)}">Buka ↗</button>`:''}</div><div class="cell-sub" style="margin-top:7px">${Utils.esc(r.ringkasan||'')}</div></div>`).join('')||'<div class="empty">Belum ada evidence serupa.</div>'}</div>`;Utils.q('.modal-body').innerHTML=body}catch(e){Utils.q('.modal-body').innerHTML=`<div class="empty">${Utils.esc(e.message)}</div>`}}
  async function saveIntelligenceFeedback(id,rating){const h=Store.hotIssueById(id);if(!h)return;const previous=cloneSafe(h);h.ai_feedback=rating;h.updated_at=Utils.isoNow();h._sync_pending=true;Store.mergeRows('hotIssues',[h]);Store.persistCache().catch(()=>{});Utils.toast(rating==='up'?'Feedback AI: Tepat • sinkronisasi latar':'Feedback AI: Kurang tepat • sinkronisasi latar','success');viewFull(id);API.simpleCrudWrite('saveHotIssueIntelligenceFeedback',{id,rating},{collection:'hotIssues',operation:'field',route:'hotissues',id,previous,current:h,label:'Feedback AI Hot Issue'})}
  async function viewFull(id){const h=await ensureFull(id);if(!h)return;const detail=detailOf(h),briefs=linkedBriefs(h.id),keywords=keywordsOf(h),map=briefMap(),support=opdSupportOf(h),conf=confidenceOf(h),verify=verificationOf(h);Utils.modal('Detail Hot Issue',`<div class="brief-detail"><div class="brief-detail-hero"><div class="brief-detail-icon">🔥</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.formatDate(h.tanggal)} • ${Utils.esc(h.sumber||platformOf(h.link))}</div><h2>${Utils.esc(h.judul||'-')}</h2><div class="brief-detail-status">${sentimentOf(h)?sentimentBadge(sentimentOf(h)):''}${urgencyBadge(urgencyOf(h))}${statusBadge(effectiveStatus(h,map))}<span class="badge badge-purple">${briefs.length} Brief</span>${confidenceBadge(h)}${credibilityBadge(h)}${earlyWarningBadge(h)}${complaintProcess(h)?'<span class="hot-complaint-badge process">⏳ Proses Aduan</span>':''}${h._sync_pending?'<span class="hot-sync-state">↻ Sinkronisasi</span>':''}</div></div></div><div class="brief-detail-layout"><div class="brief-detail-stack"><div class="brief-detail-panel"><h3>Isi Isu</h3><div class="brief-detail-copy">${LongTextEditor.render(h.deskripsi||'-')}</div></div><div class="brief-detail-panel"><h3>Ringkasan AI</h3><p class="brief-detail-copy">${Utils.esc(h.ringkasan||'Belum dianalisis.')}</p><hr class="brief-detail-divider"><h3>Rekomendasi AI</h3><p class="brief-detail-copy">${Utils.esc(h.rekomendasi_ai||'Belum tersedia.')}</p><div class="hot-feedback" style="margin-top:12px"><span class="cell-sub">Apakah analisis AI tepat?</span><button class="${h.ai_feedback==='up'?'active':''}" data-action="hot-feedback" data-rating="up" data-id="${Utils.esc(h.id)}">👍 Tepat</button><button class="${h.ai_feedback==='down'?'active':''}" data-action="hot-feedback" data-rating="down" data-id="${Utils.esc(h.id)}">👎 Kurang tepat</button></div></div>${workflowCardHtml(h)}</div><div class="brief-detail-stack"><div class="brief-detail-panel"><h3>Hasil Deteksi & Intelligence</h3><div class="brief-chip-list"><span class="brief-info-chip">Kategori: ${Utils.esc(h.kategori||'-')}</span><span class="brief-info-chip">Pilar: ${Utils.esc(pillarOf(h)||'-')}</span><span class="brief-info-chip">Skor: ${scoreOf(h)}/100</span><span class="brief-info-chip">Confidence: ${conf}%</span><span class="brief-info-chip">Tipe: ${Utils.esc(detail.tipe_isu||'-')}</span><span class="brief-info-chip">OPD Utama: ${Utils.esc(opdPrimaryOf(h)||'-')}</span>${support.map(x=>`<span class="brief-info-chip">Pendukung: ${Utils.esc(x)}</span>`).join('')}<span class="brief-info-chip">Verifikasi: ${Utils.esc(verify)}</span></div>${keywords.length?`<div class="hot-keywords">${keywords.map(x=>`<span class="hot-keyword">${Utils.esc(x)}</span>`).join('')}</div>`:''}${entityChipsHtml(h)}<div class="actions" style="margin-top:10px"><button class="btn btn-sm" data-action="hot-evidence" data-id="${Utils.esc(h.id)}">🔎 Evidence Center</button></div></div><div class="brief-detail-panel"><h3>Sumber</h3>${h.link?`<div class="brief-link-box"><div><span>${platformOf(h.link)} • ${Utils.esc(credibilityOf(h))}</span><strong>${Utils.esc(h.link)}</strong></div><button class="btn btn-sm" data-action="open-link" data-url="${Utils.esc(h.link)}">Buka ↗</button></div>`:'<p class="brief-detail-copy">Tidak ada link sumber.</p>'}<div class="cell-sub" style="margin-top:10px">Analisis: ${analyzedAtOf(h)?Utils.formatDateTime(analyzedAtOf(h)):'-'} • ${Utils.esc(modelOf(h)||'-')}</div></div>${complaintCardHtml(h)}</div></div></div>`,`<button class="btn" data-close-modal>Tutup</button>${canEdit()?`<button class="btn btn-soft" data-action="analyze-hot" data-id="${Utils.esc(h.id)}" ${aiReady()?'':'disabled'}>✨ Analisis</button><button class="btn" data-action="ai-draft-hot" data-id="${Utils.esc(h.id)}">📝 Draf Brief</button>${complaintFinal(h)?`<button class="btn" data-action="open-complaint-form" data-id="${Utils.esc(h.id)}">↗ Buka Aduan</button>`:complaintProcess(h)?`<button class="btn btn-soft" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Lanjutkan Aduan</button><button class="btn" data-action="complaint-confirm-id" data-id="${Utils.esc(h.id)}">ID Aduan</button>`:`<button class="btn btn-soft" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Jadikan Aduan</button>`}<button class="btn btn-primary" data-action="edit-hot" data-id="${Utils.esc(h.id)}">Edit</button>`:''}`,'wide')}
  function view(id){const h=Store.hotIssueById(id);if(!h)return;if(!h._lite)return viewFull(id);const map=briefMap();Utils.modal('Detail Hot Issue',`<div class="brief-detail"><div class="brief-detail-hero"><div class="brief-detail-icon">🔥</div><div class="brief-detail-heading"><div class="brief-detail-eyebrow">${Utils.formatDate(h.tanggal)} • ${Utils.esc(h.sumber||platformOf(h.link))}</div><h2>${Utils.esc(h.judul||'-')}</h2><div class="brief-detail-status">${sentimentOf(h)?sentimentBadge(sentimentOf(h)):''}${urgencyBadge(urgencyOf(h))}${statusBadge(effectiveStatus(h,map))}</div></div></div><div class="brief-detail-panel"><strong>Ringkasan langsung dari cache.</strong><p class="brief-detail-copy">${Utils.esc(h.ringkasan||'Deskripsi lengkap sedang dilengkapi di belakang layar.')}</p></div></div>`,`<button class="btn" data-close-modal>Tutup</button>${canEdit()?`${complaintFinal(h)?'':complaintProcess(h)?`<button class="btn btn-soft" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Lanjutkan Aduan</button><button class="btn" data-action="complaint-confirm-id" data-id="${Utils.esc(h.id)}">ID Aduan</button>`:`<button class="btn btn-soft" data-action="complaint-hot" data-id="${Utils.esc(h.id)}">📨 Jadikan Aduan</button>`}<button class="btn btn-primary" data-action="edit-hot" data-id="${Utils.esc(h.id)}">Edit</button>`:''}`,'wide');prefetch(id).then(full=>{if(full&&Utils.q('.modal-overlay'))viewFull(id)}).catch(()=>{})}
  async function del(id){if(!confirm('Hapus Hot Issue ini? Data langsung hilang dari tampilan dan penghapusan disinkronkan di belakang.'))return;const previous=JSON.parse(JSON.stringify(Store.hotIssueById(id)||null));Store.hotIssues=(Store.hotIssues||[]).filter(x=>String(x.id)!==String(id));Store.rebuildIndexes();Store.persistCache().catch(()=>{});Utils.closeModal();Utils.toast('Hot Issue langsung dihapus • sinkronisasi latar','success');renderResults();API.simpleCrudWrite('deleteHotIssue',{id},{collection:'hotIssues',operation:'delete',route:'hotissues',id,previous,label:'Hapus Hot Issue'})}
  const onComplaintSynced=(action,record)=>{if(!record?.id)return;if(action==='finalizeHotIssueComplaint'){clearComplaintPending(record.id);const local=Store.hotIssueById(record.id);if(local){delete local.aduan_pending_id;Store.persistCache().catch(()=>{})}if(location.hash==='#hotissues'){renderResults();Utils.toast('✓ ID Aduan terverifikasi • status sudah final','success')}}else if(action==='cancelHotIssueComplaint'){clearComplaintPending(record.id);if(location.hash==='#hotissues')renderResults()}};
  return {page,bind,openForm,openById,ensureFull,prefetch,view,analyzeExisting,del,updateStatus,openHotBulkImport,downloadHotTemplate,openComplaintFlow,openComplaintConfirm,openComplaintForm,cancelComplaint,complaintClipboardText,openWorkflow,openEvidence,saveIntelligenceFeedback,onComplaintSynced};
})();

/* ================================================================
   MEETING MODULE
================================================================ */
const Meeting = (() => {
  const canEdit=()=>Auth.has('meeting.edit');
  const canCreate=()=>Auth.has('meeting.create');
  let state={search:'',status:'',followup:'',dateFrom:'',dateTo:'',sort:'date_desc',page:1,limit:10};
  const detailInflight=new Map();
  const previewText=r=>String(r?.notulen_preview||r?.notulen||r?.keputusan_preview||r?.keputusan||r?.agenda||'').trim();

  const dateKey=value=>Utils.toDateKey(value)||'';
  const dateMs=value=>{const n=Date.parse(String(value||''));return Number.isFinite(n)?n:0};
  const text=value=>String(value||'').trim();
  const hasFollowup=r=>!!text(r.follow_up);
  const hasNote=r=>!!text(r.notulen);
  const statusOf=r=>text(r.status_followup)||'Belum mulai';

  function filteredRows(){
    const q=state.search.toLowerCase(),from=state.dateFrom||'',to=state.dateTo||'';
    return (Store.meetings||[]).filter(r=>{
      if(q){
        const hay=[r.judul_rapat,r.peserta,r.notulen_preview,r.notulen,r.agenda,r.keputusan_preview,r.keputusan,r.follow_up,r.status_followup].join(' ').toLowerCase();
        if(!hay.includes(q))return false;
      }
      if(state.status&&statusOf(r)!==state.status)return false;
      if(state.followup==='has'&&!hasFollowup(r))return false;
      if(state.followup==='none'&&hasFollowup(r))return false;
      const dk=dateKey(r.tanggal);
      if((from||to)&&!dk)return false;
      if(from&&dk<from)return false;
      if(to&&dk>to)return false;
      return true;
    });
  }

  function sortRows(rows){
    const out=[...rows];
    const statusOrder=new Map(Config.taskStatuses.map((x,i)=>[x,i]));
    out.sort((a,b)=>{
      switch(state.sort){
        case'date_asc': return dateMs(a.tanggal)-dateMs(b.tanggal);
        case'title_asc': return String(a.judul_rapat||'').localeCompare(String(b.judul_rapat||''),'id');
        case'status_asc': return (statusOrder.get(statusOf(a))??99)-(statusOrder.get(statusOf(b))??99)||dateMs(b.tanggal)-dateMs(a.tanggal);
        case'deadline_asc':{
          const ad=dateMs(a.deadline_followup)||Number.MAX_SAFE_INTEGER,bd=dateMs(b.deadline_followup)||Number.MAX_SAFE_INTEGER;
          return ad-bd||dateMs(b.tanggal)-dateMs(a.tanggal);
        }
        default:return dateMs(b.tanggal)-dateMs(a.tanggal);
      }
    });
    return out;
  }

  function summaryHtml(){
    const all=Store.meetings||[],withNote=all.filter(hasNote).length,withFollowup=all.filter(hasFollowup).length,done=all.filter(r=>statusOf(r)==='Selesai').length;
    return `<div class="meeting-summary-grid">
      <div class="meeting-stat-card"><span>Total Rapat</span><strong>${Utils.num(all.length)}</strong><small>Seluruh data rapat</small></div>
      <div class="meeting-stat-card"><span>Ada Notulen</span><strong>${Utils.num(withNote)}</strong><small>${all.length?Math.round(withNote/all.length*100):0}% terdokumentasi</small></div>
      <div class="meeting-stat-card"><span>Ada Tindak Lanjut</span><strong>${Utils.num(withFollowup)}</strong><small>Rapat dengan follow-up</small></div>
      <div class="meeting-stat-card"><span>Selesai</span><strong>${Utils.num(done)}</strong><small>Status tindak lanjut selesai</small></div>
    </div>`
  }

  function filterHtml(){
    return `<div class="meeting-toolbar">
      <div><div class="meeting-filter-label">Pencarian</div><input id="meetingSearch" class="input" placeholder="Cari judul, peserta, notulen, keputusan, tindak lanjut..." value="${Utils.esc(state.search)}"></div>
      <div><div class="meeting-filter-label">Status</div><select id="meetingStatus" class="select"><option value="">Semua status</option>${Config.taskStatuses.map(x=>`<option value="${Utils.esc(x)}" ${state.status===x?'selected':''}>${Utils.esc(x)}</option>`).join('')}</select></div>
      <div><div class="meeting-filter-label">Tindak Lanjut</div><select id="meetingFollowup" class="select"><option value="" ${!state.followup?'selected':''}>Semua</option><option value="has" ${state.followup==='has'?'selected':''}>Ada tindak lanjut</option><option value="none" ${state.followup==='none'?'selected':''}>Belum ada tindak lanjut</option></select></div>
      <div><div class="meeting-filter-label">Urutan</div><select id="meetingSort" class="select">
        <option value="date_desc" ${state.sort==='date_desc'?'selected':''}>Tanggal terbaru</option>
        <option value="date_asc" ${state.sort==='date_asc'?'selected':''}>Tanggal terlama</option>
        <option value="title_asc" ${state.sort==='title_asc'?'selected':''}>Judul A–Z</option>
        <option value="status_asc" ${state.sort==='status_asc'?'selected':''}>Status</option>
        <option value="deadline_asc" ${state.sort==='deadline_asc'?'selected':''}>Deadline terdekat</option>
      </select></div>
    </div>
    <div class="meeting-toolbar-secondary">
      <div><div class="meeting-filter-label">Tanggal Awal</div><input id="meetingDateFrom" class="input" type="date" value="${Utils.esc(state.dateFrom)}"></div>
      <div><div class="meeting-filter-label">Tanggal Akhir</div><input id="meetingDateTo" class="input" type="date" value="${Utils.esc(state.dateTo)}"></div>
      <div><div class="meeting-filter-label">Per Halaman</div><select id="meetingLimit" class="select"><option value="10" ${state.limit===10?'selected':''}>10 data</option><option value="25" ${state.limit===25?'selected':''}>25 data</option><option value="50" ${state.limit===50?'selected':''}>50 data</option></select></div>
      <div></div>
      <button class="btn" type="button" id="meetingReset">Reset Filter</button>
    </div>`
  }

  function tableHtml(rows){
    if(!rows.length)return '<div class="meeting-empty"><div class="empty-icon">📝</div><strong>Tidak ada rapat yang sesuai filter.</strong><p>Ubah pencarian atau reset filter.</p></div>';
    const desktop=`<div class="table-wrap meeting-table-desktop"><table class="meeting-table"><thead><tr><th>Rapat</th><th>Ringkasan Notulen</th><th>Tindak Lanjut</th><th>Aksi</th></tr></thead><tbody>${rows.map(r=>`<tr>
      <td><div class="meeting-title-wrap"><div class="cell-title">${Utils.esc(r.judul_rapat||'-')}</div><div class="cell-sub">${r.tanggal?Utils.formatDateTime(r.tanggal):'-'}</div>${r.peserta?`<div class="cell-sub meeting-participants">👥 ${Utils.esc(r.peserta)}</div>`:''}</div></td>
      <td><div class="cell-sub meeting-table-summary">${Utils.esc((previewText(r)||'Belum ada notulen').slice(0,320))}</div></td>
      <td>${Utils.statusBadge(statusOf(r))}${statusAuditHtml(r)}<div class="cell-sub meeting-followup-note">${Utils.esc((r.follow_up||'Belum ada tindak lanjut').slice(0,200))}</div>${(r.deadline_followup&&(hasFollowup(r)||statusOf(r)!=='Belum mulai'))?`<div class="cell-sub">Deadline ${Utils.formatDate(r.deadline_followup)}</div>`:''}</td>
      <td><div class="meeting-compact-actions"><button class="btn btn-sm btn-icon" data-action="view-meeting" data-id="${r.id}" title="Lihat">👁</button><button class="btn btn-sm" data-action="pdf-meeting" data-id="${r.id}">PDF</button>${canEdit()?`<button class="btn btn-sm btn-icon" data-action="edit-meeting" data-id="${r.id}" title="Edit">✎</button><button class="btn btn-sm btn-icon btn-danger" data-action="delete-meeting" data-id="${r.id}" title="Hapus">🗑</button>`:''}</div></td>
    </tr>`).join('')}</tbody></table></div>`;
    const mobile=`<div class="meeting-mobile-list">${rows.map(r=>`<article class="meeting-mobile-card"><h4>${Utils.esc(r.judul_rapat||'-')}</h4><div class="cell-sub">${r.tanggal?Utils.formatDateTime(r.tanggal):'-'}</div><div class="meeting-mobile-meta">${Utils.statusBadge(statusOf(r))}${r.peserta?`<span class="badge badge-gray">👥 ${Utils.esc(r.peserta)}</span>`:''}</div><div class="meeting-mobile-section"><strong>Notulen</strong><p>${Utils.esc((previewText(r)||'Belum ada notulen').slice(0,280))}</p></div>${hasFollowup(r)?`<div class="meeting-mobile-section"><strong>Tindak Lanjut</strong><p>${Utils.esc(r.follow_up)}</p></div>`:''}<div class="meeting-mobile-actions"><button class="btn btn-sm" data-action="view-meeting" data-id="${r.id}">Lihat</button><button class="btn btn-sm" data-action="pdf-meeting" data-id="${r.id}">PDF</button>${canEdit()?`<button class="btn btn-sm" data-action="edit-meeting" data-id="${r.id}">Edit</button>`:''}</div></article>`).join('')}</div>`;
    return desktop+mobile;
  }

  function pagerHtml(total){
    const pages=Math.max(1,Math.ceil(total/state.limit));state.page=Math.min(Math.max(1,state.page),pages);
    const nums=[];for(let i=Math.max(1,state.page-2);i<=Math.min(pages,state.page+2);i++)nums.push(`<button type="button" class="btn btn-sm ${i===state.page?'active':''}" data-meeting-page="${i}">${i}</button>`);
    return `<div class="meeting-result-meta"><span>Menampilkan ${total?((state.page-1)*state.limit+1):0}–${Math.min(state.page*state.limit,total)} dari ${Utils.num(total)} rapat</span><div class="meeting-pager">${state.page>1?`<button type="button" class="btn btn-sm" data-meeting-page="${state.page-1}">‹</button>`:''}${nums.join('')}${state.page<pages?`<button type="button" class="btn btn-sm" data-meeting-page="${state.page+1}">›</button>`:''}</div></div>`
  }

  function renderResults(){
    const rows=sortRows(filteredRows()),total=rows.length,pages=Math.max(1,Math.ceil(total/state.limit));
    state.page=Math.min(Math.max(1,state.page),pages);
    const pageRows=rows.slice((state.page-1)*state.limit,state.page*state.limit);
    const box=Utils.q('#meetingResults'),pager=Utils.q('#meetingPager');
    if(box)box.innerHTML=tableHtml(pageRows);
    if(pager)pager.innerHTML=pagerHtml(total);
    bindPager();
  }

  function bindPager(){
    Utils.qa('[data-meeting-page]').forEach(b=>b.onclick=()=>{state.page=Number(b.dataset.meetingPage)||1;renderResults();Utils.q('#meetingListCard')?.scrollIntoView({behavior:'smooth',block:'start'})})
  }

  function bind(){
    const q=Utils.q('#meetingSearch'),status=Utils.q('#meetingStatus'),follow=Utils.q('#meetingFollowup'),from=Utils.q('#meetingDateFrom'),to=Utils.q('#meetingDateTo'),sort=Utils.q('#meetingSort'),limit=Utils.q('#meetingLimit'),reset=Utils.q('#meetingReset');
    if(q)q.oninput=Utils.debounce(()=>{state.search=q.value;state.page=1;renderResults()},180);
    if(status)status.onchange=()=>{state.status=status.value;state.page=1;renderResults()};
    if(follow)follow.onchange=()=>{state.followup=follow.value;state.page=1;renderResults()};
    if(from)from.onchange=()=>{state.dateFrom=from.value;state.page=1;renderResults()};
    if(to)to.onchange=()=>{state.dateTo=to.value;state.page=1;renderResults()};
    if(sort)sort.onchange=()=>{state.sort=sort.value;state.page=1;renderResults()};
    if(limit)limit.onchange=()=>{state.limit=Number(limit.value)||10;state.page=1;renderResults()};
    if(reset)reset.onclick=()=>{state={search:'',status:'',followup:'',dateFrom:'',dateTo:'',sort:'date_desc',page:1,limit:10};App.navigate('meetings',false)};
    const refresh=Utils.q('#meetingRefresh');if(refresh)refresh.onclick=async()=>{refresh.disabled=true;refresh.textContent='↻ Memuat…';try{await BackgroundSyncManager.refreshModule?.('meetings',{force:true});Utils.toast('Data Rapat diperbarui','success')}catch(e){Utils.toast('Refresh Rapat gagal: '+e.message,'error')}finally{refresh.disabled=false;refresh.textContent='↻ Refresh'}};
    bindPager()
  }

  function page(){
    const rows=sortRows(filteredRows()),total=rows.length,pages=Math.max(1,Math.ceil(total/state.limit));state.page=Math.min(Math.max(1,state.page),pages);
    const pageRows=rows.slice((state.page-1)*state.limit,state.page*state.limit);
    return `<div class="section-row"><div class="section-title"><h3>Rapat & Notulen</h3><p>Temukan rapat lebih cepat dengan pencarian, filter, dan urutan.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="meetingRefresh">↻ Refresh</button>${canCreate()?'<button class="btn btn-primary" data-action="new-meeting">＋ Rapat Baru</button>':''}</div></div>
      ${summaryHtml()}
      <div class="card card-pad meeting-list-card" id="meetingListCard">
        ${filterHtml()}
        <div id="meetingResults">${tableHtml(pageRows)}</div>
        <div id="meetingPager">${pagerHtml(total)}</div>
      </div>`
  }

  function form(r={}){
    const openOptional=!!(r.agenda||r.keputusan||r.follow_up||r.file||r.deadline_followup||(r.status_followup&&r.status_followup!=='Belum mulai'));
    return `<form id="meetingForm"><input type="hidden" name="id" value="${Utils.esc(r.id||'')}"><div class="meeting-quick-form">
      <div class="form-group full"><label>Judul Rapat *</label><input class="input" name="judul_rapat" required placeholder="Contoh: Evaluasi Konten Mingguan" value="${Utils.esc(r.judul_rapat||'')}"></div>
      <div class="form-group"><label>Tanggal & Waktu</label><input class="input" type="datetime-local" name="tanggal" value="${Utils.esc(r.tanggal||Utils.today()+'T09:00')}"></div>
      <div class="form-group"><label>Peserta</label><input class="input" name="peserta" placeholder="Nama tim / peserta utama" value="${Utils.esc(r.peserta||'')}"></div>
      <div class="form-group full meeting-main-note"><label>Notulen / Catatan Rapat</label><textarea data-text-editor class="textarea" name="notulen" placeholder="Tulis poin hasil rapat. Pisahkan tiap poin dengan Enter.">${Utils.esc(r.notulen||'')}</textarea><div class="meeting-help">Cukup isi poin penting. Agenda, keputusan, dan tindak lanjut bisa ditambahkan pada Detail Tambahan bila diperlukan.</div></div>
      <details class="meeting-optional" ${openOptional?'open':''}><summary><span>Detail Tambahan <small style="font-weight:500;color:var(--muted)">(opsional)</small></span></summary><div class="meeting-optional-body">
        <div class="form-group full"><label>Agenda / Tujuan Rapat</label><textarea data-text-editor class="textarea" name="agenda" rows="3" placeholder="Apa yang dibahas dalam rapat?">${Utils.esc(r.agenda||'')}</textarea></div>
        <div class="form-group full"><label>Keputusan Utama</label><textarea data-text-editor class="textarea" name="keputusan" rows="3" placeholder="Keputusan yang disepakati">${Utils.esc(r.keputusan||'')}</textarea></div>
        <div class="form-group full"><label>Tindak Lanjut</label><textarea data-text-editor class="textarea" name="follow_up" rows="3" placeholder="Siapa melakukan apa setelah rapat?">${Utils.esc(r.follow_up||'')}</textarea></div>
        <div class="form-group"><label>Deadline Tindak Lanjut</label><input class="input" type="date" name="deadline_followup" value="${Utils.esc(r.deadline_followup||'')}"></div>
        <div class="form-group"><label>Status Tindak Lanjut</label><select class="select" name="status_followup">${Config.taskStatuses.map(x=>`<option ${x===(r.status_followup||'Belum mulai')?'selected':''}>${x}</option>`).join('')}</select></div>
        <div class="form-group full"><label>Link File / Dokumen</label><input class="input" type="url" name="file" placeholder="https://..." value="${Utils.esc(r.file||'')}"></div>
      </div></details>
    </div></form>`
  }

  async function ensureFull(id,{silent=false}={}){
    const key=String(id||'');let current=(Store.meetings||[]).find(x=>String(x.id)===key);
    if(current&&!current._lite)return current;
    let work=detailInflight.get(key);
    if(!work){
      work=(async()=>{
        let row=(Store.meetings||[]).find(x=>String(x.id)===key);
        if(row&&!row._lite)return row;
        try{
          const cached=await ClientCache.getDetail('meeting',key),rec=cached?.record;
          if(rec?.id&&(!row?.updated_at||String(rec.updated_at||'')===String(row.updated_at||''))){
            rec._lite=false;Store.mergeRows('meetings',[rec]);return (Store.meetings||[]).find(x=>String(x.id)===key)||rec;
          }
        }catch{}
        const out=await API.call('getMeetingDetail',{id:key},{skipQueue:true,fastFail:true}),full=out?.record||out;
        if(full?.id){
          full._lite=false;Store.mergeRows('meetings',[full]);ClientCache.setDetail('meeting',key,full).catch(()=>{});
          return (Store.meetings||[]).find(x=>String(x.id)===key)||full;
        }
        return row||null;
      })();
      detailInflight.set(key,work);
      work.finally(()=>{if(detailInflight.get(key)===work)detailInflight.delete(key)}).catch(()=>{});
    }
    try{return await work}catch(e){if(!silent)Utils.toast('Detail Rapat gagal dimuat: '+e.message,'error');return current||null}
  }
  function prefetch(id){return ensureFull(id,{silent:true})}
  async function openById(id){
    let r=(Store.meetings||[]).find(x=>String(x.id)===String(id));
    if(!r)return Utils.toast('Rapat tidak ditemukan.','error');
    if(!r._lite)return openForm(r);
    Utils.modal('Edit Rapat',`<div class="meeting-detail-head"><h2>${Utils.esc(r.judul_rapat||'Rapat')}</h2><div class="cell-sub">Menyiapkan detail notulen…</div></div>`,`<button class="btn" data-close-modal>Batal</button>`,'small');
    r=await ensureFull(id);
    if(r){Utils.closeModal();openForm(r)}
  }

  function openForm(r={}){
    Utils.modal(r.id?'Edit Rapat':'Rapat Baru',form(r),`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveMeeting">Simpan</button>`);
    const f=Utils.q('#meetingForm');f._draftController=FormDraft.attach(f,{entity:'meeting',recordId:r.id||'new'});Utils.q('#saveMeeting').onclick=saveForm
  }

  async function saveForm(){
    const f=Utils.q('#meetingForm');if(!f.reportValidity())return;
    const btn=Utils.q('#saveMeeting');if(btn.disabled)return;btn.disabled=true;
    const d=Utils.formData(f),old=Store.meetings.find(x=>x.id===d.id),previous=old?JSON.parse(JSON.stringify(old)):null,now=Utils.isoNow();
    d.id=d.id||Utils.id('RPT');d.created_by=old?.created_by||Auth.session.user.nama;d.created_at=old?.created_at||now;d.updated_at=now;d._expected_updated_at=old?.updated_at||'';
    if(old&&String(old.status_followup||'')!==String(d.status_followup||'')){d.status_updated_by=Auth.session?.user?.nama||'';d.status_updated_by_id=Auth.session?.user?.id||'';d.status_updated_at=now}
    const local={...d,_sync_pending:true};delete local._expected_updated_at;
    Store.mergeRows('meetings',[local]);Store.persistCache().catch(()=>{});
    f._draftController?.clear();Utils.closeModal();Utils.toast('Rapat disimpan • sinkronisasi cepat','success');App.navigate('meetings',false);
    API.simpleCrudWrite('saveMeeting',{record:d},{collection:'meetings',operation:'save',route:'meetings',id:d.id,previous,current:local,label:'Simpan Rapat'})
  }

  async function view(id){
    const r=await ensureFull(id);if(!r)return;
    Utils.modal('Detail Rapat',documentHtml(r),`<button class="btn" data-close-modal>Tutup</button><button class="btn btn-primary" data-action="pdf-meeting" data-id="${id}">Export PDF</button>`)
  }

  function documentHtml(r){
    const status=statusOf(r);
    return `<div class="meeting-detail-head"><h2>${Utils.esc(r.judul_rapat||'Rapat')}</h2><div class="meeting-detail-meta"><span class="badge badge-gray">📅 ${r.tanggal?Utils.formatDateTime(r.tanggal):'-'}</span>${r.peserta?`<span class="badge badge-gray">👥 ${Utils.esc(r.peserta)}</span>`:''}${r.file?`<a class="badge badge-blue" href="${Utils.esc(r.file)}" target="_blank" rel="noopener">🔗 Buka File</a>`:''}</div></div>
    <div class="meeting-detail-grid"><section class="meeting-detail-card primary"><h3>📝 Notulen</h3>${LongTextEditor.render(r.notulen||'Belum ada notulen.')}</section><aside class="meeting-side-stack">${r.agenda?`<section class="meeting-detail-card"><h3>🎯 Agenda</h3>${LongTextEditor.render(r.agenda)}</section>`:''}${r.keputusan?`<section class="meeting-detail-card"><h3>✅ Keputusan</h3>${LongTextEditor.render(r.keputusan)}</section>`:''}<section class="meeting-detail-card"><h3>↗ Tindak Lanjut</h3>${LongTextEditor.render(r.follow_up||'Belum ada tindak lanjut.')}<div class="meeting-follow-status">${Utils.statusBadge(status)}${r.deadline_followup?`<span class="badge badge-gray">Deadline ${Utils.formatDate(r.deadline_followup)}</span>`:''}</div>${statusAuditHtml(r)}</section></aside></div>`
  }

  function print(r){
    const optional=[r.agenda?`<div class="section"><h3>Agenda</h3>${LongTextEditor.render(r.agenda)}</div>`:'',r.keputusan?`<div class="section"><h3>Keputusan</h3>${LongTextEditor.render(r.keputusan)}</div>`:'',(r.follow_up||r.deadline_followup)?`<div class="section"><h3>Tindak Lanjut</h3><table><tr><th>Tindak Lanjut</th><th>Deadline</th><th>Status</th></tr><tr><td>${LongTextEditor.render(r.follow_up||'-')}</td><td>${r.deadline_followup?Utils.formatDate(r.deadline_followup):'-'}</td><td>${Utils.esc(statusOf(r))}</td></tr></table></div>`:''].join('');
    Utils.printDocument('Notulen '+r.judul_rapat,`<h1 class="title">NOTULEN RAPAT</h1><div class="date">${Utils.formatDateTime(r.tanggal)}</div><div class="section"><h3>Judul Rapat</h3><p><strong>${Utils.esc(r.judul_rapat)}</strong></p></div>${r.peserta?`<div class="section"><h3>Peserta</h3><p>${Utils.esc(r.peserta)}</p></div>`:''}<div class="section"><h3>Notulen</h3>${LongTextEditor.render(r.notulen||'Belum ada notulen.')}</div>${optional}`)
  }

  async function del(id){
    if(!confirm('Hapus data rapat?'))return;
    const previous=JSON.parse(JSON.stringify(Store.meetings.find(x=>String(x.id)===String(id))||null));
    Store.meetings=(Store.meetings||[]).filter(x=>String(x.id)!==String(id));Store.rebuildIndexes();Store.persistCache().catch(()=>{});
    Utils.toast('Rapat dihapus • sinkronisasi cepat','success');App.navigate('meetings',false);
    API.simpleCrudWrite('deleteMeeting',{id},{collection:'meetings',operation:'delete',route:'meetings',id,previous,label:'Hapus Rapat'})
  }

  return {page,bind,openForm,openById,ensureFull,prefetch,view,print,del};
})()

/* ================================================================
   REPORT / WHATSAPP / PDF MODULE
================================================================ */
const Report = (() => {
  let selected=Utils.today();
  function summary(date=selected){const day=Utils.toDateKey(date)||Utils.today();const onPublish=b=>Utils.sameDate(b.tanggal,day),onWork=b=>Utils.sameDate(b.tanggal,day)||Utils.sameDate(b.deadline,day);const briefs=(Store.briefs||[]).filter(b=>!b.archived),allTasks=(Store.tasks||[]).filter(t=>!t.archived);const pub=briefs.filter(b=>onPublish(b)&&['Publish','Insight'].includes(b.status));const prod=briefs.filter(b=>onWork(b)&&!['Publish','Insight'].includes(b.status));const insight=briefs.filter(b=>(onPublish(b)||Utils.sameDate(b.updated_at,day))&&Number(b.insight_reach)>0);const tasks=allTasks.filter(t=>Utils.sameDate(t.deadline,day));return {day,pub,prod,insight,tasks}}
  function wa(date=selected){const s=summary(date);return `📊 *REPORT PRODUKSI KONTEN*\n\nTanggal: ${Utils.formatDate(s.day)}\n\n✅ *Publish:*\n${s.pub.map(x=>`- ${x.judul}${x.link_konten?`\n  ${x.link_konten}`:''}`).join('\n')||'-'}\n\n⚙️ *Produksi:*\n${s.prod.map(x=>`- ${x.judul} (${x.status})`).join('\n')||'-'}\n\n🧑‍💻 *Tugas Hari Ini:*\n${s.tasks.map(x=>`- ${x.petugas}: ${x.judul_tugas} (${x.status})`).join('\n')||'-'}\n\n📈 *Insight:*\n${s.insight.map(x=>`- ${x.judul}: ${Utils.num(x.insight_reach)} reach`).join('\n')||'-'}`}
  function page(){selected=Utils.toDateKey(selected)||Utils.today();const s=summary();return `<div class="section-row"><div class="section-title"><h3>Report Harian</h3><p>Ringkasan brief, publikasi, tugas, dan insight berdasarkan tanggal terpilih.</p></div><div class="actions"><button class="btn btn-soft" data-action="copy-report">💬 Copy WhatsApp</button><button class="btn" data-action="pdf-report">PDF</button>${Auth.has('report.export')?'<button class="btn" data-action="export-report">Excel</button>':''}</div></div><div class="card card-pad"><div class="toolbar"><label style="font-size:12px;font-weight:800">Tanggal</label><input id="reportDate" class="input" type="date" value="${selected}"><span class="badge badge-blue">${s.pub.length+s.prod.length} brief • ${s.tasks.length} tugas</span></div><div id="reportBody">${body(s)}</div></div>`}
  function body(s){return `<div class="grid grid-4"><div class="card card-pad"><h4 style="margin-top:0">✅ Publish (${s.pub.length})</h4>${s.pub.map(x=>`<div style="padding:9px 0;border-bottom:1px solid #fce7f3"><strong>${Utils.esc(x.judul)}</strong><div class="cell-sub">${x.link_konten?`<a href="${Utils.esc(x.link_konten)}" target="_blank">${Utils.esc(x.link_konten)}</a>`:'Link belum diisi'}</div></div>`).join('')||'<p class="cell-sub">Belum ada publish.</p>'}</div><div class="card card-pad"><h4 style="margin-top:0">⚙️ Produksi (${s.prod.length})</h4>${s.prod.map(x=>`<div style="padding:9px 0;border-bottom:1px solid #fce7f3"><strong>${Utils.esc(x.judul)}</strong><div class="cell-sub">${Utils.statusBadge(x.status)}</div></div>`).join('')||'<p class="cell-sub">Belum ada proses.</p>'}</div><div class="card card-pad"><h4 style="margin-top:0">🧑‍💻 Tugas (${s.tasks.length})</h4>${s.tasks.map(x=>`<div style="padding:9px 0;border-bottom:1px solid #fce7f3"><strong>${Utils.esc(x.petugas)}</strong><div class="cell-sub">${Utils.esc(x.judul_tugas)} • ${Utils.statusBadge(x.status)}</div></div>`).join('')||'<p class="cell-sub">Belum ada tugas.</p>'}</div><div class="card card-pad"><h4 style="margin-top:0">📈 Insight (${s.insight.length})</h4>${s.insight.map(x=>`<div style="padding:9px 0;border-bottom:1px solid #fce7f3"><strong>${Utils.esc(x.judul)}</strong><div class="cell-sub">${Utils.num(x.insight_reach)} reach</div></div>`).join('')||'<p class="cell-sub">Belum ada insight.</p>'}</div></div><div class="code-note" style="margin-top:18px">${Utils.esc(wa(s.day))}</div>`}
  function bind(){const input=Utils.q('#reportDate');if(input)input.onchange=e=>{selected=Utils.toDateKey(e.target.value)||Utils.today();const s=summary(selected);const bodyEl=Utils.q('#reportBody');if(bodyEl)bodyEl.innerHTML=body(s)}}
  function print(){const s=summary();Utils.printDocument('Report Harian '+s.day,`<h1 class="title">REPORT PRODUKSI KONTEN</h1><div class="date">${Utils.formatDate(s.day)}</div><div class="section"><h3>Konten Publish</h3><table><tr><th>Judul</th><th>Link</th></tr>${s.pub.map(x=>`<tr><td>${Utils.esc(x.judul)}</td><td>${Utils.esc(x.link_konten||'-')}</td></tr>`).join('')||'<tr><td colspan="2">-</td></tr>'}</table></div><div class="section"><h3>Konten Produksi</h3><table><tr><th>Judul</th><th>Status</th></tr>${s.prod.map(x=>`<tr><td>${Utils.esc(x.judul)}</td><td>${Utils.esc(x.status)}</td></tr>`).join('')||'<tr><td colspan="2">-</td></tr>'}</table></div><div class="section"><h3>Tugas Hari Ini</h3><table><tr><th>PIC</th><th>Tugas</th><th>Status</th></tr>${s.tasks.map(x=>`<tr><td>${Utils.esc(x.petugas)}</td><td>${Utils.esc(x.judul_tugas)}</td><td>${Utils.esc(x.status)}</td></tr>`).join('')||'<tr><td colspan="3">-</td></tr>'}</table></div><div class="section"><h3>Insight</h3><table><tr><th>Judul</th><th>Reach</th></tr>${s.insight.map(x=>`<tr><td>${Utils.esc(x.judul)}</td><td>${Utils.num(x.insight_reach)}</td></tr>`).join('')||'<tr><td colspan="2">-</td></tr>'}</table></div>`)}
  function exportExcel(){const s=summary();Utils.exportXls(`report_${s.day}.xls`,{PUBLISH:[['Judul','Link'],...s.pub.map(x=>[x.judul,x.link_konten||''])],PRODUKSI:[['Judul','Status'],...s.prod.map(x=>[x.judul,x.status])],TUGAS:[['PIC','Tugas','Status','Deadline'],...s.tasks.map(x=>[x.petugas,x.judul_tugas,x.status,Utils.toDateKey(x.deadline)])],INSIGHT:[['Judul','Reach'],...s.insight.map(x=>[x.judul,Number(x.insight_reach)||0])]})}
  return {page,bind,wa,print,exportExcel};
})();

/* ================================================================
   ACCOUNT / TEMPLATE / ACTIVITY MODULES
================================================================ */
const AdminModule = (() => {
  function accountsPage(){const manage=Auth.has('account.manage_permissions');return `<div class="section-row"><div class="section-title"><h3>Kelola Akun</h3><p>Status staf, akses pengguna, role preset, dan hak akses modular.</p></div><div class="actions"><button class="btn btn-soft" data-action="refresh-accounts">↻ Muat Ulang Akun</button>${manage?'<button class="btn btn-primary" data-action="new-account">＋ Tambah Akun</button>':''}</div></div><div class="card card-pad"><div class="table-wrap"><table><thead><tr><th>Nama</th><th>Username</th><th>Password</th><th>WhatsApp</th><th>Role</th><th>Status Staf</th><th>Aksi</th></tr></thead><tbody>${Store.accounts.map(a=>`<tr><td><div class="user-mini"><div class="avatar">${Utils.initials(a.nama)}</div><strong style="color:#4a1028">${Utils.esc(a.nama)}</strong></div></td><td>${Utils.esc(a.username)}</td><td><code>${Utils.esc(a.password)}</code></td><td>${Utils.esc(a.whatsapp||a.no_wa||'-')}</td><td>${Utils.statusBadge(a.role)}</td><td>${StaffRoster.ready()?`<span class="badge ${StaffRoster.isActive(a)?'badge-green':'badge-gray'}">${StaffRoster.employmentStatus(a)}</span>${StaffRoster.employmentPending(a.id)?'<div class="cell-sub">Menunggu sinkronisasi status</div>':''}${a._sync_pending?'<div class="cell-sub">Menunggu sinkronisasi akun</div>':''}${StaffRoster.resignedAt(a)?`<div class="cell-sub">Sejak ${Utils.formatDate(StaffRoster.resignedAt(a))}</div>`:''}`:'<span class="cell-sub">Memuat status…</span>'}</td><td>${manage?`<button class="btn btn-sm" data-action="edit-account" data-id="${a.id}">Edit</button> <button class="btn btn-sm btn-danger" data-action="delete-account" data-id="${a.id}">Hapus</button>`:'<span class="cell-sub">Lihat saja</span>'}</td></tr>`).join('')}</tbody></table></div></div>`}
  async function refreshAccounts(){
    if(!Auth.has('account.view'))return;
    const button=Utils.q('[data-action="refresh-accounts"]');
    if(button?.disabled)return;
    if(button){button.disabled=true;button.textContent='Memuat akun…'}
    try{const updated=await ReferenceManager.ensure({force:true});if(!updated||!Auth.has('account.view'))return;if(location.hash==='#accounts')App.navigate('accounts',false);Utils.toast('Daftar akun terbaru sudah dimuat.','success')}
    catch(err){Utils.toast('Daftar akun belum dapat diperbarui: '+err.message,'error')}
    finally{if(button?.isConnected){button.disabled=false;button.textContent='↻ Muat Ulang Akun'}}
  }
  function permissionMatrixHtml(a={}){
    const current=new Set(Array.isArray(a.permissions)?a.permissions:[]);
    const preset=Permissions.preset(a.role||'STAF'),hasOverride=a.permissions_override===true;
    return `<div class="form-group full"><label>Hak Akses Modular</label><div class="permission-grid">${Permissions.MODULES.map(([mod,label,acts])=>`<div class="permission-card"><strong>${Utils.esc(label)}</strong>${acts.map(act=>{const key=`${mod}.${act}`,checked=hasOverride?current.has(key):(current.size?current.has(key):(preset.has('*')||preset.has(key)));return `<label class="permission-check"><input type="checkbox" name="permission" value="${Utils.esc(key)}" ${checked?'checked':''}> ${Utils.esc(act.replaceAll('_',' '))}</label>`}).join('')}</div>`).join('')}</div><div class="file-note">Role menjadi preset awal. Centang di atas menjadi hak akses efektif akun. SUPERADMIN tetap dapat dipulihkan lewat role.</div></div>`
  }
  async function accountForm(a={}){
    if(!Auth.has('account.manage_permissions'))return;
    if(!await EditorReferences.prepare())return;
    const employment=StaffRoster.employmentStatus(a);
    Utils.modal(a.id?'Edit Akun':'Tambah Akun',`<form id="accountForm"><input type="hidden" name="id" value="${Utils.esc(a.id||'')}"><div class="form-grid"><div class="form-group full"><label>Nama</label><input class="input" required name="nama" value="${Utils.esc(a.nama||'')}"></div><div class="form-group"><label>Username</label><input class="input" required name="username" value="${Utils.esc(a.username||'')}"></div><div class="form-group"><label>Password</label><input class="input" required name="password" value="${Utils.esc(a.password||'')}"></div><div class="form-group"><label>Nomor WhatsApp</label><input class="input" inputmode="tel" name="whatsapp" placeholder="62812xxxxxxxx" value="${Utils.esc(a.whatsapp||a.no_wa||'')}"><div class="file-note">Gunakan format 62 tanpa tanda +.</div></div><div class="form-group"><label>Role Preset</label><select class="select" name="role">${Object.values(Config.roles).map(r=>`<option ${r===a.role?'selected':''}>${r}</option>`).join('')}</select></div><div class="form-group"><label>Status Staf</label><select class="select" name="employment_status" id="staffEmploymentStatus" ${StaffRoster.canManage()?'':'disabled'}><option ${employment==='Aktif'?'selected':''}>Aktif</option><option ${employment==='Resign'?'selected':''}>Resign</option></select><div class="file-note">Staf resign tetap memiliki riwayat kerja dan tidak ditawarkan untuk penugasan baru.</div></div><div class="form-group" id="staffResignedDateWrap"><label>Tanggal Resign</label><input class="input" type="date" name="resigned_at" value="${Utils.esc(StaffRoster.resignedAt(a)||Utils.today())}" ${StaffRoster.canManage()?'':'disabled'}></div>${permissionMatrixHtml(a)}</div><p id="accountFormError" class="roster-warning" role="alert" hidden></p></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveAccount">Simpan</button>`,'wide');
    const form=Utils.q('#accountForm'),select=form.elements.employment_status;
    const showDate=()=>{Utils.q('#staffResignedDateWrap').hidden=select.value!=='Resign';form.elements.resigned_at.required=select.value==='Resign'};
    select.onchange=showDate;showDate();const initial=Utils.formData(form),initialPermissions=Utils.qa('input[name="permission"]:checked',form).map(x=>x.value).sort().join('|');
    Utils.q('#saveAccount').onclick=async()=>{
      if(!form.reportValidity())return;const btn=Utils.q('#saveAccount');if(btn.disabled)return;btn.disabled=true;
      try{
        const fields=Utils.formData(form),old=Store.accountById(fields.id),status=StaffRoster.canManage()?fields.employment_status:StaffRoster.employmentStatus(old),resignedAt=fields.resigned_at||'',permissions=Utils.qa('input[name="permission"]:checked',form).map(x=>x.value);
        if(status==='Resign'&&!/^\d{4}-\d{2}-\d{2}$/.test(resignedAt))throw new Error('Tanggal resign wajib diisi.');
        const statusChanged=status!==StaffRoster.employmentStatus(old)||status==='Resign'&&resignedAt!==StaffRoster.resignedAt(old),permissionChanged=permissions.slice().sort().join('|')!==initialPermissions,accountChanged=!old||permissionChanged||['nama','username','password','whatsapp','role'].some(k=>String(fields[k]||'')!==String(initial[k]||''));
        delete fields.employment_status;delete fields.resigned_at;
        const now=Utils.isoNow(),record={...(old||{}),...fields,id:fields.id||Utils.id('ACC'),created_at:old?.created_at||now,updated_at:now,permissions:permissionChanged||!old?permissions:old.permissions,permissions_override:permissionChanged||!old?true:old.permissions_override};
        delete record._sync_pending;delete record._sync_error;
        if(accountChanged){
          Store.mergeRows('accounts',[{...record,_sync_pending:true}]);
          const accepted=await API.simpleCrudWrite('saveAccount',{record},{collection:'accounts',operation:'save',route:'accounts',id:record.id,previous:old,current:record,label:'Simpan Akun'});
          if(!accepted?.queued)throw new Error(accepted?.error||'Antrean akun tidak dapat disimpan.');
        }
        if(statusChanged)StaffRoster.queueEmployment(record.id,status,resignedAt);
        Store.persistCache('accounts').catch(()=>{});Utils.closeModal();App.navigate('accounts',false);Utils.toast(accountChanged||statusChanged?'Perubahan akun diterapkan • menunggu sinkronisasi':'Tidak ada perubahan akun.','success');
      }catch(e){Utils.toast(e.message,'error');const box=Utils.q('#accountFormError');if(box){box.hidden=false;box.textContent=e.message}}
      finally{btn.disabled=false}
    };
  }
  async function deleteAccount(id){if(!confirm('Hapus akun?'))return;const previous=JSON.parse(JSON.stringify(Store.accounts.find(x=>String(x.id)===String(id))||null));Store.accounts=(Store.accounts||[]).filter(x=>String(x.id)!==String(id));Store.rebuildIndexes();Store.persistCache().catch(()=>{});Utils.toast('Akun dihapus • sinkronisasi latar','success');App.navigate('accounts',false);API.backgroundWrite('deleteAccount',{id},{collection:'accounts',operation:'delete',route:'accounts',id,previous,label:'Hapus Akun'})}
  function templatesPage(){const manage=Auth.has('template.manage');return `<div class="section-row"><div class="section-title"><h3>Template Brief</h3><p>Preset untuk mempercepat pembuatan konten.</p></div>${manage?'<button class="btn btn-primary" data-action="new-template">＋ Template</button>':''}</div><div class="grid grid-3">${Store.templates.map(t=>`<div class="card card-pad"><span class="badge badge-blue">${Utils.esc(Config.resolvePillar(t.konten_pilar))}</span><h3>${Utils.esc(t.nama)}</h3><div class="cell-sub" style="min-height:58px">${LongTextEditor.render(t.detail_brief||'')}</div>${manage?`<div class="actions"><button class="btn btn-sm" data-action="edit-template" data-id="${t.id}">Edit</button><button class="btn btn-sm btn-danger" data-action="delete-template" data-id="${t.id}">Hapus</button></div>`:''}</div>`).join('')}</div>`}
  function templateForm(t={}){Utils.modal(t.id?'Edit Template':'Buat Template',`<form id="templateForm"><input type="hidden" name="id" value="${Utils.esc(t.id||'')}"><div class="form-grid"><div class="form-group full"><label>Nama Template</label><input class="input" name="nama" required value="${Utils.esc(t.nama||'')}"></div><div class="form-group full"><label>Detail Brief</label><textarea data-text-editor class="textarea" name="detail_brief">${Utils.esc(t.detail_brief||'')}</textarea></div><div class="form-group full"><label>Tujuan Konten</label><textarea data-text-editor class="textarea" name="tujuan_konten">${Utils.esc(t.tujuan_konten||'')}</textarea></div><div class="form-group"><label>Pilar</label><select class="select" name="konten_pilar">${Config.pillars.map(x=>`<option ${x===Config.resolvePillar(t.konten_pilar||Config.pillars[0])?'selected':''}>${x}</option>`).join('')}</select></div><div class="form-group"><label>Kategori</label><select class="select" name="kategori_konten">${Config.categories.map(x=>`<option ${x===t.kategori_konten?'selected':''}>${x}</option>`).join('')}</select></div></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveTemplate">Simpan</button>`);Utils.q('#saveTemplate').onclick=async()=>{const f=Utils.q('#templateForm');if(!f.reportValidity())return;const btn=Utils.q('#saveTemplate');if(btn.disabled)return;btn.disabled=true;const d=Utils.formData(f),old=Store.templates.find(x=>String(x.id)===String(d.id)),previous=old?JSON.parse(JSON.stringify(old)):null,now=Utils.isoNow();d.id=d.id||Utils.id('TPL');d.created_by=old?.created_by||Auth.session.user.nama;d.created_at=old?.created_at||now;d.updated_at=now;const local={...d,_sync_pending:true};Store.mergeRows('templates',[local]);Store.persistCache().catch(()=>{});Utils.closeModal();Utils.toast('Template disimpan • sinkronisasi latar','success');App.navigate('templates',false);API.backgroundWrite('saveTemplate',{record:d},{collection:'templates',operation:'save',route:'templates',id:d.id,previous,label:'Simpan Template'})}}
  async function deleteTemplate(id){if(!confirm('Hapus template?'))return;const previous=JSON.parse(JSON.stringify(Store.templates.find(x=>String(x.id)===String(id))||null));Store.templates=(Store.templates||[]).filter(x=>String(x.id)!==String(id));Store.rebuildIndexes();Store.persistCache().catch(()=>{});Utils.toast('Template dihapus • sinkronisasi latar','success');App.navigate('templates',false);API.backgroundWrite('deleteTemplate',{id},{collection:'templates',operation:'delete',route:'templates',id,previous,label:'Hapus Template'})}
  function activityPage(){return `<div class="section-row"><div class="section-title"><h3>Activity Log</h3><p>Jejak login, tambah, edit, hapus, dan publish.</p></div></div><div class="card card-pad"><div class="table-wrap"><table><thead><tr><th>Waktu</th><th>User</th><th>Aksi</th><th>Entitas</th><th>Detail</th></tr></thead><tbody>${Store.activity.map(l=>`<tr><td>${Utils.formatDateTime(l.created_at)}</td><td>${Utils.esc(l.user)}</td><td>${Utils.statusBadge(l.action)}</td><td>${Utils.esc(l.entity)}<div class="cell-sub">${Utils.esc(l.entity_id||'')}</div></td><td>${Utils.esc(l.detail||'')}</td></tr>`).join('')||'<tr><td colspan="5"><div class="empty">Belum ada aktivitas.</div></td></tr>'}</tbody></table></div></div>`}
  return {accountsPage,refreshAccounts,accountForm,deleteAccount,templatesPage,templateForm,deleteTemplate,activityPage};
})();


/* ================================================================
   PWA / INSTALL MODULE
================================================================ */
const PWA = (() => {
  let deferredPrompt=null,installBanner=null,controllerReloaded=false;
  const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent);
  const isAndroid=()=>/android/i.test(navigator.userAgent);
  const secureContext=()=>location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname);
  const canRegister=()=>secureContext()&&'serviceWorker' in navigator;
  function status(){
    if(isStandalone())return {key:'ready',label:'Sudah terinstal',detail:'Aplikasi sedang berjalan dalam mode standalone.'};
    if(deferredPrompt)return {key:'available',label:'Siap diinstal',detail:'Browser mendukung instalasi langsung.'};
    if(location.protocol==='file:')return {key:'limited',label:'Perlu hosting HTTPS',detail:'File lokal dapat dibuka, tetapi instalasi PWA memerlukan URL HTTPS.'};
    if(!secureContext())return {key:'limited',label:'Koneksi belum aman',detail:'Gunakan HTTPS agar service worker dan instalasi aktif.'};
    if(isIOS())return {key:'available',label:'Tambahkan ke Layar Utama',detail:'Gunakan menu Bagikan pada Safari.'};
    return {key:'available',label:'Shortcut tersedia',detail:'Gunakan tombol instal atau menu browser.'};
  }
  function statusHtml(){const s=status();return `<span class="pwa-status ${s.key}">${s.key==='ready'?'✓':s.key==='limited'?'!':'📲'} ${Utils.esc(s.label)}</span><div class="cell-sub" style="margin-top:8px">${Utils.esc(s.detail)}</div>`}
  function createBanner(){
    if(installBanner||isStandalone())return;
    installBanner=document.createElement('div');installBanner.id='pwaInstallBanner';installBanner.className='pwa-install-banner hidden';
    installBanner.innerHTML=`<div class="pwa-install-banner-icon">📲</div><div class="pwa-install-banner-copy"><strong>Instal MEDIA WADUL GUS'E di HP</strong><span>Buka seperti aplikasi dan tambahkan ikon ke layar utama.</span></div><div class="pwa-install-banner-actions"><button class="btn btn-primary btn-sm" type="button" data-pwa-install>Instal</button><button class="btn btn-sm" type="button" data-pwa-dismiss>Nanti</button></div>`;
    document.body.appendChild(installBanner);
  }
  function showBanner(){createBanner();if(installBanner&&!sessionStorage.getItem('pwa_banner_dismissed'))installBanner.classList.remove('hidden')}
  function hideBanner(){installBanner?.classList.add('hidden')}
  function steps(){
    if(location.protocol==='file:')return `<div class="pwa-note"><strong>File sedang dibuka dari penyimpanan lokal.</strong><br>PWA tidak dapat dipasang langsung dari alamat <code>file://</code>. Unggah seluruh isi paket ini ke hosting HTTPS, lalu buka URL tersebut melalui HP.</div><div class="pwa-guide-step"><b>1</b><div><strong>Unggah paket PWA</strong><p>Upload index.html, manifest.webmanifest, sw.js, dan folder icons tanpa mengubah strukturnya.</p></div></div><div class="pwa-guide-step"><b>2</b><div><strong>Buka URL HTTPS</strong><p>Gunakan Chrome Android atau Safari iPhone untuk membuka alamat aplikasi.</p></div></div><div class="pwa-guide-step"><b>3</b><div><strong>Tekan Instal Aplikasi</strong><p>Tombol instal akan aktif setelah browser membaca manifest dan service worker.</p></div></div>`;
    if(isIOS())return `<div class="pwa-guide-step"><b>1</b><div><strong>Buka melalui Safari</strong><p>Pastikan aplikasi tidak dibuka dari browser di dalam WhatsApp atau Instagram.</p></div></div><div class="pwa-guide-step"><b>2</b><div><strong>Tekan tombol Bagikan</strong><p>Pilih ikon kotak dengan panah ke atas pada toolbar Safari.</p></div></div><div class="pwa-guide-step"><b>3</b><div><strong>Pilih Tambahkan ke Layar Utama</strong><p>Konfirmasi nama aplikasi, kemudian tekan Tambah.</p></div></div>`;
    if(isAndroid())return `<div class="pwa-guide-step"><b>1</b><div><strong>Buka melalui Google Chrome</strong><p>Gunakan URL HTTPS aplikasi.</p></div></div><div class="pwa-guide-step"><b>2</b><div><strong>Tekan Instal Aplikasi</strong><p>Gunakan tombol pada CMS. Jika tidak muncul, buka menu ⋮ Chrome.</p></div></div><div class="pwa-guide-step"><b>3</b><div><strong>Pilih Instal aplikasi</strong><p>Pada sebagian perangkat tertulis “Tambahkan ke layar utama”.</p></div></div>`;
    return `<div class="pwa-guide-step"><b>1</b><div><strong>Buka menu browser</strong><p>Cari pilihan Instal aplikasi atau Tambahkan ke layar utama.</p></div></div><div class="pwa-guide-step"><b>2</b><div><strong>Konfirmasi instalasi</strong><p>Ikon MEDIA WADUL GUS'E akan ditambahkan sebagai aplikasi.</p></div></div>`;
  }
  function showGuide(){
    const s=status();Utils.modal("Instal MEDIA WADUL GUS'E",`<div style="margin-bottom:16px">${statusHtml()}</div><div class="pwa-guide">${steps()}</div><div class="login-note" style="margin-top:15px"><strong>Catatan:</strong> halaman dan aset aplikasi dapat tersimpan untuk dibuka kembali. Sinkronisasi serta perubahan data Google Spreadsheet tetap membutuhkan koneksi internet.</div>`,`<button class="btn" data-close-modal>Tutup</button>`,'small');
  }
  async function install(){
    hideBanner();
    if(isStandalone()){Utils.toast('Aplikasi sudah terinstal','success');return}
    if(!deferredPrompt){showGuide();return}
    try{deferredPrompt.prompt();const choice=await deferredPrompt.userChoice;if(choice.outcome==='accepted')Utils.toast('Instalasi aplikasi dimulai','success');else Utils.toast('Instalasi dibatalkan');deferredPrompt=null}catch(err){Utils.toast('Prompt instalasi tidak tersedia. Gunakan menu browser.','error');showGuide()}
  }
  async function register(){
    if(!canRegister())return;
    try{
      const swUrl='./sw.js?v='+encodeURIComponent(APP_BUILD);const reg=await navigator.serviceWorker.register(swUrl,{scope:'./',updateViaCache:'none'})
      reg.addEventListener('updatefound',()=>{const worker=reg.installing;if(!worker)return;worker.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)Utils.toast('Pembaruan aplikasi siap. Muat ulang untuk memakai versi terbaru.','success')})});
      navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controllerReloaded)return;controllerReloaded=true;let last=0;try{last=Number(sessionStorage.getItem('mwg_sw_reload_guard')||0)}catch{}const now=Date.now();if(now-last>12000){try{sessionStorage.setItem('mwg_sw_reload_guard',String(now))}catch{}location.reload()}else{console.warn('Reload Service Worker ditahan untuk mencegah reload loop.')}});
    }catch(err){console.warn('Service worker gagal didaftarkan:',err)}
  }
  function init(){
    createBanner();register();
    setTimeout(()=>{if(deferredPrompt)showBanner()},1200);
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;showBanner()});
  window.addEventListener('appinstalled',()=>{deferredPrompt=null;hideBanner();Utils.toast("MEDIA WADUL GUS'E berhasil diinstal",'success')});
  document.addEventListener('click',e=>{if(e.target.closest('[data-pwa-install]')){e.preventDefault();install()}if(e.target.closest('[data-pwa-dismiss]')){sessionStorage.setItem('pwa_banner_dismissed','1');hideBanner()}});
  return {init,install,showGuide,status,statusHtml,isStandalone};
})();

/* ================================================================
   FOOTAGE GOOGLE DRIVE MODULE (LAZY LOAD)
================================================================ */
const FootageModule = (() => {
  let state={page:1,limit:10,search:'',month:''},loading=false;
  const canManage=()=>Auth.has('footage.create');
  const normalizeDriveUrl=value=>{try{const u=new URL(String(value||'').trim());return /(^|\.)drive\.google\.com$|(^|\.)docs\.google\.com$/i.test(u.hostname)?u.href:''}catch{return ''}};
  const linkedBrief=id=>Store.briefs.find(b=>String(b.id)===String(id));
  const canEdit=row=>Auth.has('footage.edit');
  function page(){return `<div class="section-row"><div class="section-title"><h3>Footage Google Drive</h3><p>Simpan link footage dengan satu proses sederhana dan cepat. Data cache tampil lebih dulu.</p></div>${canManage()?'<button class="btn btn-primary" data-action="new-footage">＋ Tambah Link Footage</button>':''}</div><div class="login-note" style="margin-bottom:16px">Klik Simpan → data langsung tampil → server menyimpan di latar. Hanya ada satu status: <strong>Menyimpan</strong> atau <strong>Belum tersimpan</strong>.</div><div class="card card-pad"><div class="toolbar"><input id="footageSearch" class="input search-small" placeholder="Cari judul, keterangan, atau pembuat..."><input id="footageMonth" class="input" type="month"><select id="footageLimit" class="select"><option value="10">10 data</option><option value="25">25 data</option><option value="50">50 data</option></select><button class="btn" id="footageReset" type="button">Reset</button></div><div id="footageResults"><div class="footage-loading"><div><div class="skeleton" style="width:240px;margin:auto"></div><p class="cell-sub" style="text-align:center">Memuat link footage...</p></div></div></div></div>`}
  async function init(){
    API.initFootageSimpleSync?.();const search=Utils.q('#footageSearch'),month=Utils.q('#footageMonth'),limit=Utils.q('#footageLimit'),reset=Utils.q('#footageReset');if(!search)return;
    const cached=FastModuleCache.get('footages',900000);if(!(Store.footages||[]).length&&cached?.rows){Store.footages=API.reconcileFootageRows(cached.rows);Store.footageMeta=cached.meta||null}
    search.value=state.search;month.value=state.month;limit.value=String(state.limit);
    search.oninput=Utils.debounce(()=>{state.search=search.value.trim();state.page=1;refreshLocal()},180);
    month.onchange=()=>{state.month=month.value;state.page=1;refreshLocal()};
    limit.onchange=()=>{state.limit=Number(limit.value)||10;state.page=1;refreshLocal()};
    reset.onclick=()=>{state={page:1,limit:10,search:'',month:''};search.value='';month.value='';limit.value='10';refreshLocal()};
    if((Store.footages||[]).length)refreshLocal();
    load({silent:(Store.footages||[]).length>0}).catch(()=>{});
  }
  async function load({silent=false}={}){
    if(loading)return;loading=true;const box=Utils.q('#footageResults');if(!silent&&box&&!(Store.footages||[]).length)box.innerHTML='<div class="footage-loading"><div><div class="skeleton" style="width:240px;margin:auto"></div><p class="cell-sub" style="text-align:center">Memuat link footage...</p></div></div>';
    try{const result=await API.call('getFootages',{page:1,limit:50,search:'',month:''}),rows=API.reconcileFootageRows(result.rows||[]);Store.footages=rows;Store.footageMeta={...result,rows};FastModuleCache.set('footages',{rows,meta:Store.footageMeta});Store.persistCache().catch(()=>{});if(location.hash==='#footages')refreshLocal()}catch(e){if((Store.footages||[]).length){if(location.hash==='#footages')refreshLocal()}else if(box)box.innerHTML=`<div class="empty"><div class="empty-icon">⚠️</div><strong>Footage gagal dimuat</strong><p>${Utils.esc(e.message)}</p></div>`}finally{loading=false}
  }
  function preload(){const cached=FastModuleCache.get('footages',900000);if(cached?.rows&&!(Store.footages||[]).length)Store.footages=API.reconcileFootageRows(cached.rows);return load({silent:true})}
  function render(result){const box=Utils.q('#footageResults');if(!box)return;const rows=result.rows||[];box.innerHTML=`<div class="footage-grid">${rows.map(card).join('')||'<div class="empty" style="grid-column:1/-1"><div class="empty-icon">🎬</div>Belum ada link footage.</div>'}</div>${pager(result)}`;Utils.qa('[data-footage-page]',box).forEach(b=>b.onclick=()=>{state.page=Number(b.dataset.footagePage)||1;refreshLocal()})}
  function refreshLocal(){const q=String(state.search||'').toLowerCase(),month=String(state.month||''),rows=[...(Store.footages||[])].filter(x=>(!q||[x.judul,x.keterangan,x.link_gdrive,x.created_by].join(' ').toLowerCase().includes(q))&&(!month||String(x.tanggal||'').slice(0,7)===month)).sort((a,b)=>String(b.updated_at||b.created_at||b.tanggal||'').localeCompare(String(a.updated_at||a.created_at||a.tanggal||''))),total=rows.length,pages=Math.max(1,Math.ceil(total/state.limit));state.page=Math.min(Math.max(1,state.page),pages);render({rows:rows.slice((state.page-1)*state.limit,state.page*state.limit),total,page:state.page,total_pages:pages})}
  function syncStatus(row){if(row._sync_error)return `<span class="badge badge-red">${Utils.esc(row._sync_error)}</span><button class="btn btn-sm" data-action="retry-footage-sync" data-id="${row.id}">Coba lagi</button>`;if(row._sync_pending)return '<span class="sync-pending-badge">Menyimpan</span>';return ''}
  function card(row){const brief=linkedBrief(row.brief_id);return `<article class="footage-card"><div class="footage-card-head"><div class="footage-card-title"><h4>${Utils.esc(row.judul||'Tanpa judul')}</h4><p>${Utils.formatDate(row.tanggal)} • ${Utils.esc(row.created_by||'-')}</p></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><span class="badge badge-blue">Google Drive</span>${syncStatus(row)}</div></div>${row.keterangan?`<div class="footage-description">${LongTextEditor.render(row.keterangan)}</div>`:''}<div class="footage-meta">${brief?`<span class="badge badge-purple">Brief: ${Utils.esc(brief.judul)}</span>`:'<span class="badge badge-gray">Tanpa brief</span>'}<span class="badge badge-gray">${Utils.formatDateTime(row.updated_at||row.created_at)}</span></div><div class="footage-actions"><button class="btn btn-sm btn-primary" data-action="open-link" data-url="${Utils.esc(row.link_gdrive)}">Buka Drive ↗</button><button class="btn btn-sm" data-action="copy-footage-link" data-id="${row.id}">Salin Link</button>${canEdit(row)?`<button class="btn btn-sm" data-action="edit-footage" data-id="${row.id}">Edit</button><button class="btn btn-sm btn-danger" data-action="delete-footage" data-id="${row.id}">Hapus</button>`:''}</div></article>`}
  function pager(result){const total=Number(result.total)||0,pages=Math.max(1,Number(result.total_pages)||1),page=Math.min(Math.max(1,Number(result.page)||1),pages);const nums=[];for(let p=Math.max(1,page-2);p<=Math.min(pages,page+2);p++)nums.push(`<button class="btn btn-sm ${p===page?'active':''}" data-footage-page="${p}">${p}</button>`);return `<div class="pagination-bar"><span class="pagination-info">${Utils.num(total)} data • Halaman ${page} dari ${pages}</span>${pages>1?`<div class="pagination-controls"><button class="btn btn-sm" data-footage-page="${Math.max(1,page-1)}" ${page<=1?'disabled':''}>‹</button>${nums.join('')}<button class="btn btn-sm" data-footage-page="${Math.min(pages,page+1)}" ${page>=pages?'disabled':''}>›</button></div>`:''}</div>`}
  function form(row={}){const briefOptions=[`<option value="">Tidak terkait brief</option>`,...Store.briefs.filter(b=>!b.archived).sort((a,b)=>String(b.tanggal||'').localeCompare(String(a.tanggal||''))).map(b=>`<option value="${Utils.esc(b.id)}" ${String(b.id)===String(row.brief_id||'')?'selected':''}>${Utils.esc(b.judul)}</option>`)].join('');return `<form id="footageForm"><input type="hidden" name="id" value="${Utils.esc(row.id||'')}"><div class="form-grid"><div class="form-group full"><label>Judul Footage *</label><input class="input" name="judul" required maxlength="160" value="${Utils.esc(row.judul||'')}" placeholder="Contoh: Footage kunjungan Home Care Patrang"></div><div class="form-group"><label>Tanggal</label><input class="input" type="date" name="tanggal" value="${Utils.esc(Utils.toDateKey(row.tanggal)||Utils.today())}" required></div><div class="form-group"><label>Brief terkait</label><select class="select" name="brief_id">${briefOptions}</select></div><div class="form-group full"><label>Link Google Drive *</label><input class="input" type="url" name="link_gdrive" required value="${Utils.esc(row.link_gdrive||'')}" placeholder="https://drive.google.com/..."><div class="file-note">Gunakan link berbagi file atau folder Google Drive yang dapat diakses tim.</div><div id="driveLinkPreview" class="drive-link-preview hidden"></div></div><div class="form-group full"><label>Keterangan</label><textarea data-text-editor class="textarea" name="keterangan" maxlength="1000" placeholder="Isi folder, lokasi pengambilan, jenis shot, atau catatan editor.">${Utils.esc(row.keterangan||'')}</textarea></div></div></form>`}
  function openForm(row={}){Utils.modal(row.id?'Edit Link Footage':'Tambah Link Footage',form(row),`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveFootage">Simpan</button>`);const f=Utils.q('#footageForm'),link=f.elements.link_gdrive,preview=Utils.q('#driveLinkPreview');f._draftController=FormDraft.attach(f,{entity:'footage',recordId:row.id||'new'});const show=()=>{const valid=normalizeDriveUrl(link.value);preview.classList.toggle('hidden',!link.value);preview.textContent=valid?'✓ Link Google Drive valid':'⚠ Link harus berasal dari drive.google.com atau docs.google.com'};link.oninput=show;show();Utils.q('#saveFootage').onclick=()=>{if(!f.reportValidity())return;const d=Utils.formData(f),valid=normalizeDriveUrl(d.link_gdrive);if(!valid){Utils.toast('Masukkan link Google Drive yang valid.','error');return}const old=(Store.footages||[]).find(x=>String(x.id)===String(d.id)),previous=old?JSON.parse(JSON.stringify(old)):null,now=Utils.isoNow();d.id=d.id||Utils.id('FTG');d.link_gdrive=valid;d.created_by=old?.created_by||Auth.session.user.nama;d.created_by_id=old?.created_by_id||Auth.session.user.id||'';d.created_at=old?.created_at||now;d.updated_at=now;d._expected_updated_at=row.updated_at||'';const local={...d,_sync_pending:true,_sync_error:''};delete local._expected_updated_at;Store.mergeRows('footages',[local]);Store.persistCache().catch(()=>{});f._draftController?.clear();Utils.closeModal();Utils.toast('Footage langsung ditambahkan • sedang disimpan','success');refreshLocal();API.saveFootageSimple(d,previous)}}
  function del(id){if(!confirm('Hapus link footage ini? File di Google Drive tidak akan ikut terhapus.'))return;const previous=JSON.parse(JSON.stringify(get(id)||null));Store.footages=(Store.footages||[]).filter(x=>String(x.id)!==String(id));Store.persistCache().catch(()=>{});refreshLocal();Utils.toast('Link Footage dihapus','success');API.deleteFootageSimple(id,previous)}
  function retry(id){API.retryFootageSimple(id)}
  function get(id){return (Store.footages||[]).find(x=>String(x.id)===String(id))}
  return {page,init,openForm,del,retry,get,load,preload,refreshLocal};
})();

/* ================================================================
   ANALYST HTML DOCUMENT MODULE
================================================================ */
const HtmlDocumentModule = (() => {
  const MAX_FILE_BYTES=20*1024*1024;
  const MAX_PACKED_BYTES=24*1024*1024;
  const VIEW_CACHE_LIMIT=2;
  const canManage=()=>Auth.has('html.manage');
  let pendingFile=null,previewUrl='',viewState={page:1,limit:12,search:''};
  const viewCache=new Map(),activeUploads=new Map();

  const fileSize=v=>{const n=Number(v)||0;if(!n)return '-';if(n<1024)return `${n} B`;if(n<1024*1024)return `${(n/1024).toFixed(1)} KB`;return `${(n/1024/1024).toFixed(2)} MB`};
  const revokePreview=()=>{if(previewUrl){try{URL.revokeObjectURL(previewUrl)}catch{}previewUrl=''}};
  const bytesToBase64=bytes=>{let out='',step=0x8000;for(let i=0;i<bytes.length;i+=step)out+=String.fromCharCode(...bytes.subarray(i,Math.min(i+step,bytes.length)));return btoa(out)};
  const base64ToBytes=value=>{const raw=atob(String(value||'')),out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out};
  const toDigestBuffer=input=>{if(input instanceof ArrayBuffer)return input;if(ArrayBuffer.isView(input))return input.buffer.slice(input.byteOffset,input.byteOffset+input.byteLength);return new Uint8Array(input||[]).buffer};

  async function sha256Hex(input){if(!crypto?.subtle)return '';const hash=await crypto.subtle.digest('SHA-256',toDigestBuffer(input));return [...new Uint8Array(hash)].map(v=>v.toString(16).padStart(2,'0')).join('')}
  async function packHtml(buffer){
    const raw=new Uint8Array(buffer);let packed=raw,encoding='plain-base64';
    if(typeof CompressionStream!=='undefined'){
      const stream=new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'));
      packed=new Uint8Array(await new Response(stream).arrayBuffer());encoding='gzip-base64';
    }
    if(packed.byteLength>MAX_PACKED_BYTES)throw new Error(`Hasil kompresi terlalu besar (${fileSize(packed.byteLength)}). Batas payload ${fileSize(MAX_PACKED_BYTES)}.`);
    const payload_sha256=await sha256Hex(packed);
    if(encoding==='gzip-base64')return {encoding,html_gzip_base64:bytesToBase64(packed),compressed_size:packed.byteLength,payload_sha256};
    return {encoding,html_base64:bytesToBase64(packed),compressed_size:packed.byteLength,payload_sha256};
  }
  async function unpackHtml(data){
    if(data?.content_encoding==='gzip-base64'&&data?.html_gzip_base64){
      if(typeof DecompressionStream==='undefined')throw new Error('Browser belum mendukung pembukaan dokumen terkompresi. Gunakan Chrome terbaru.');
      const stream=new Blob([base64ToBytes(data.html_gzip_base64)]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    }
    if(data?.content_encoding==='plain-base64'&&data?.html_base64)return base64ToBytes(data.html_base64);
    return new TextEncoder().encode(String(data?.html_content||''));
  }

  function viewCacheKey(meta){return `${meta?.id||''}|${meta?.updated_at||meta?.created_at||''}`}
  function cacheViewBlob(meta,blob){const key=viewCacheKey(meta);if(!key||!blob)return;viewCache.delete(key);viewCache.set(key,{blob,at:Date.now()});while(viewCache.size>VIEW_CACHE_LIMIT)viewCache.delete(viewCache.keys().next().value)}
  function cachedViewBlob(meta){const item=viewCache.get(viewCacheKey(meta));if(!item)return null;item.at=Date.now();return item.blob}

  function validCoreExecUrl(){
    const base=String(Config.data.apiUrl||'').trim();
    return /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:[?#]|$)/i.test(base)?base.replace(/[?#].*$/,''):'';
  }
  function buildPublicUrl(meta){
    const id=String(meta?.id||'').trim(),base=validCoreExecUrl();
    if(!base||!id)return '';
    const hash=String(meta?.content_sha256||'').trim().toLowerCase();
    const v=/^[a-f0-9]{64}$/.test(hash)?hash.slice(0,16):'';
    return `${base}?public_html_direct=${encodeURIComponent(id)}${v?`&v=${encodeURIComponent(v)}`:''}`;
  }
  async function ensurePublicAccess(id,{silent=false}={}){
    const meta=(Store.htmlDocuments||[]).find(x=>String(x.id)===String(id));
    if(!meta)throw new Error('Dokumen HTML tidak ditemukan pada aplikasi.');
    const url=buildPublicUrl(meta);
    if(!url)throw new Error('URL Apps Script /exec belum valid pada konfigurasi aplikasi.');
    return {meta,url};
  }
  function currentPageDocs(){
    const docs=docsFiltered(),pages=Math.max(1,Math.ceil(docs.length/viewState.limit));
    viewState.page=Math.min(Math.max(1,viewState.page),pages);
    return docs.slice((viewState.page-1)*viewState.limit,viewState.page*viewState.limit);
  }
  function hydrateVisiblePublicLinks(){
    // v1.30.3: tidak ada request API. Link dibangun lokal dari document id + /exec aktif.
    return;
  }


  function docsFiltered(){
    const q=String(viewState.search||'').toLowerCase();
    return [...(Store.htmlDocuments||[])]
      .filter(d=>!q||[d.judul,d.nama_file,d.created_by,d.tanggal].join(' ').toLowerCase().includes(q))
      .sort((a,b)=>String(b.created_at||b.tanggal).localeCompare(String(a.created_at||a.tanggal)));
  }

  function uploadState(d){
    if(d._sync_error||d.upload_status==='ERROR')return `<span class="html-upload-state error">⚠ Gagal upload</span>`;
    if(d._sync_pending||d.upload_status==='UPLOADING')return `<span class="html-upload-state pending">↥ Mengunggah…</span>`;
    return '';
  }
  function publicActions(d){
    if(d._sync_pending||d.upload_status==='UPLOADING')return `<button class="btn btn-sm" disabled>Upload berlangsung</button>`;
    const url=buildPublicUrl(d);
    if(!url)return `<button class="btn btn-sm" disabled>URL /exec belum valid</button>`;
    return `<button class="btn btn-sm btn-primary" data-action="open-html-public" data-id="${Utils.esc(d.id)}">Buka Publik ↗</button><button class="btn btn-sm" data-action="copy-html-public" data-id="${Utils.esc(d.id)}">Salin Link</button>`;
  }
  function card(d){
    const storage=d.storage_type==='DRIVE_GZIP'?'Google Drive • GZIP':(d.storage_type==='DRIVE'?'Google Drive':(d.upload_status==='UPLOADING'?'Upload latar':(d.html_content?'Spreadsheet lama':'Penyimpanan')));
    return `<article class="html-doc-card"><div class="html-doc-card-head"><div><h4>${Utils.esc(d.judul||'Tanpa judul')}</h4><div class="cell-sub">${Utils.formatDate(d.tanggal)} • ${Utils.esc(d.created_by||'-')}<br>${Utils.esc(d.nama_file||'file.html')}</div></div><div class="actions">${uploadState(d)}${!d._sync_pending?`<button class="btn btn-sm" data-action="view-html-document" data-id="${Utils.esc(d.id)}">Buka</button>`:''}${canManage()?`<button class="btn btn-sm btn-danger" data-action="delete-html-document" data-id="${Utils.esc(d.id)}">Hapus</button>`:''}</div></div><div style="padding:18px;border-top:1px solid var(--line);background:var(--surface-2)"><div class="pillars"><span class="badge badge-blue">${Utils.esc(storage)}</span><span class="badge badge-gray">${fileSize(d.file_size)}</span>${Number(d.compressed_size)>0?`<span class="badge badge-green">Kompresi ${fileSize(d.compressed_size)}</span>`:''}<span class="badge badge-gray">HTML</span></div>${d._sync_error?`<p class="cell-sub" style="margin-top:10px;color:#b91c1c">${Utils.esc(d._sync_error)}</p>`:`<p class="cell-sub" style="margin-top:10px">${d._sync_pending?'Dokumen sudah muncul di aplikasi. Upload Google Drive berjalan di background; jangan tutup tab sampai status selesai.':'File Drive tetap privat. Link publik dapat dibuka siapa pun yang memiliki tautannya.'}</p>`}<div class="html-public-box"><strong>🌐 Akses Publik</strong><span>${buildPublicUrl(d)?Utils.esc(buildPublicUrl(d)):d._sync_pending?'Link tersedia setelah upload selesai.':'URL /exec belum valid.'}</span><div class="actions" style="margin-top:8px">${publicActions(d)}</div></div></div></article>`;
  }

  function resultHtml(){
    const docs=docsFiltered(),pages=Math.max(1,Math.ceil(docs.length/viewState.limit));
    viewState.page=Math.min(Math.max(1,viewState.page),pages);
    const rows=docs.slice((viewState.page-1)*viewState.limit,viewState.page*viewState.limit),nums=[];
    for(let p=Math.max(1,viewState.page-2);p<=Math.min(pages,viewState.page+2);p++)nums.push(`<button class="btn btn-sm ${p===viewState.page?'active':''}" data-html-page="${p}">${p}</button>`);
    const empty=!Store.lazyLoaded.htmlDocuments?'<div class="card card-pad" style="grid-column:1/-1"><div class="skeleton" style="height:120px"></div><p class="cell-sub">Memuat metadata HTML di latar...</p></div>':'<div class="card empty" style="grid-column:1/-1"><div class="empty-icon">⌘</div>Belum ada dokumen HTML yang sesuai.</div>';
    return `<div class="html-doc-grid">${rows.map(card).join('')||empty}</div><div class="pagination-bar"><span class="pagination-info">${Utils.num(docs.length)} dokumen • Halaman ${viewState.page} dari ${pages}</span>${pages>1?`<div class="pagination-controls"><button class="btn btn-sm" data-html-page="${Math.max(1,viewState.page-1)}" ${viewState.page<=1?'disabled':''}>‹</button>${nums.join('')}<button class="btn btn-sm" data-html-page="${Math.min(pages,viewState.page+1)}" ${viewState.page>=pages?'disabled':''}>›</button></div>`:''}</div>`;
  }
  function page(){
    Store.hydrateModuleCache?.('htmlDocuments');
    return `<div class="section-row"><div class="section-title"><h3>Dokumen HTML Analis</h3><p>Simple upload: dokumen langsung muncul, file dikirim ke Drive di background, lalu otomatis mendapat link publik.</p></div>${canManage()?'<button class="btn btn-primary" data-action="new-html-document">＋ Upload HTML</button>':''}</div><div class="login-note" style="margin-bottom:16px">Maksimal <strong>20 MB sebelum kompresi</strong>. Setelah klik Simpan, kartu langsung tampil tanpa menunggu upload selesai. File GZIP di Google Drive tetap privat; akses publik diberikan melalui tautan khusus <strong>siapa pun yang memiliki link</strong>.</div><div class="card card-pad"><div class="toolbar"><input id="htmlDocumentSearch" class="input search-small" placeholder="Cari judul, nama file, atau pembuat..." value="${Utils.esc(viewState.search)}"><select id="htmlDocumentLimit" class="select"><option value="12" ${viewState.limit===12?'selected':''}>12 / halaman</option><option value="24" ${viewState.limit===24?'selected':''}>24 / halaman</option><option value="48" ${viewState.limit===48?'selected':''}>48 / halaman</option></select><button class="btn" id="htmlDocumentReset" type="button">Reset</button><span class="module-cache-note">⚡ Local-first</span></div><div id="htmlDocumentResults">${resultHtml()}</div></div>`;
  }
  function renderResults(){
    const box=Utils.q('#htmlDocumentResults');if(!box)return;
    box.innerHTML=resultHtml();
    Utils.qa('[data-html-page]',box).forEach(btn=>btn.onclick=()=>{viewState.page=Number(btn.dataset.htmlPage)||1;renderResults();box.scrollIntoView({behavior:'smooth',block:'start'})});
    hydrateVisiblePublicLinks();
  }
  function bind(){
    const search=Utils.q('#htmlDocumentSearch'),limit=Utils.q('#htmlDocumentLimit'),reset=Utils.q('#htmlDocumentReset');if(!search)return;
    search.oninput=Utils.debounce(()=>{viewState.search=search.value.trim();viewState.page=1;renderResults()},140);
    limit.onchange=()=>{viewState.limit=Number(limit.value)||12;viewState.page=1;renderResults()};
    reset.onclick=()=>{viewState={page:1,limit:12,search:''};search.value='';limit.value='12';renderResults()};
    renderResults();
  }

  async function postHtmlDirect(record){
    const body=JSON.stringify({action:'saveHtmlDocument',payload:{record},token:Auth.session?.token||''});
    return fetch(Config.data.apiUrl,{
      method:'POST',
      mode:'no-cors',
      credentials:'omit',
      redirect:'follow',
      headers:{'Content-Type':'text/plain;charset=utf-8'},
      body
    });
  }
  async function verifyUploaded(record){
    const out=await API.call('verifyHtmlDocumentSave',{record:{id:record.id,content_sha256:record.content_sha256}},{skipQueue:true});
    if(!out?.saved)throw new Error(out?.mismatch?'Checksum file di server tidak cocok.':'Upload belum terkonfirmasi oleh server.');
    return out.record;
  }
  function mergeUploadResult(saved){
    const clean={...saved,_sync_pending:false,_sync_error:'',upload_status:'READY'};
    clean.public_url=buildPublicUrl(clean);
    Store.htmlDocuments=[clean,...(Store.htmlDocuments||[]).filter(x=>String(x.id)!==String(clean.id))];
    Store.lazyLoaded.htmlDocuments=true;
    FastModuleCache.set('htmlDocuments',{rows:Store.htmlDocuments});
    Store.persistCache().catch(()=>{});
    if(location.hash==='#htmlfiles')renderResults();
    return clean;
  }
  function markUploadError(id,error){
    const row=(Store.htmlDocuments||[]).find(x=>String(x.id)===String(id));if(!row)return;
    row._sync_pending=false;row.upload_status='ERROR';row._sync_error=String(error?.message||error||'Upload gagal');
    FastModuleCache.set('htmlDocuments',{rows:Store.htmlDocuments});Store.persistCache().catch(()=>{});
    if(location.hash==='#htmlfiles')renderResults();
  }
  async function runUpload(record){
    if(activeUploads.has(record.id))return activeUploads.get(record.id);
    const job=(async()=>{
      try{
        await postHtmlDirect(record);
        const saved=await verifyUploaded(record);
        mergeUploadResult(saved);
        Utils.toast('HTML selesai diunggah • link publik siap','success');
      }catch(err){
        markUploadError(record.id,err);
        Utils.toast('Upload HTML gagal: '+String(err?.message||err),'error');
      }finally{
        activeUploads.delete(record.id);
      }
    })();
    activeUploads.set(record.id,job);
    return job;
  }

  function openForm(){
    pendingFile=null;revokePreview();
    Utils.modal('Upload Dokumen HTML',`<form id="htmlDocumentForm"><div class="form-grid"><div class="form-group full"><label>Judul</label><input class="input" name="judul" required maxlength="150" placeholder="Judul laporan atau analisa"></div><div class="form-group"><label>Tanggal</label><input class="input" name="tanggal" type="date" value="${Utils.today()}" readonly></div><div class="form-group"><label>File HTML</label><input class="input" id="htmlFileInput" type="file" accept=".html,.htm,text/html" required><div class="file-note">Maksimal 20 MB. Preview dan kompresi disiapkan sebelum upload, sehingga setelah Simpan Anda tidak perlu menunggu modal.</div></div><div class="form-group full"><div id="htmlUploadStatus" class="login-note">Pilih file HTML. Preview muncul segera; checksum dan GZIP disiapkan di browser.</div></div><div class="form-group full"><label>Preview</label><iframe id="htmlUploadPreview" class="html-upload-preview" sandbox="allow-scripts" srcdoc="<p style='font-family:Arial;padding:20px'>Pilih file HTML untuk melihat preview.</p>"></iframe></div></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveHtmlDocument">Simpan & Upload Latar</button>`,'wide');

    const input=Utils.q('#htmlFileInput'),form=Utils.q('#htmlDocumentForm'),status=Utils.q('#htmlUploadStatus'),preview=Utils.q('#htmlUploadPreview'),saveBtn=Utils.q('#saveHtmlDocument');
    input.onchange=async()=>{
      const file=input.files?.[0];pendingFile=null;revokePreview();if(!file)return;
      if(!/\.html?$/i.test(file.name)){Utils.toast('Pilih file berformat HTML.','error');input.value='';return}
      if(file.size>MAX_FILE_BYTES){Utils.toast(`File terlalu besar. Maksimal 20 MB. Ukuran file: ${fileSize(file.size)}`,'error');input.value='';return}
      previewUrl=URL.createObjectURL(file);preview.removeAttribute('srcdoc');preview.src=previewUrl;
      saveBtn.disabled=true;status.innerHTML=`<strong>Menyiapkan file…</strong><br>${Utils.esc(file.name)} • ${fileSize(file.size)} • preview sudah siap`;
      try{
        const buffer=await file.arrayBuffer();
        const [hash,packed]=await Promise.all([sha256Hex(buffer),packHtml(buffer)]);
        pendingFile={name:file.name,size:file.size,sha256:hash,packed};
        const savedPct=file.size?Math.max(0,Math.round((1-packed.compressed_size/file.size)*100)):0;
        status.innerHTML=`<strong>Siap ⚡</strong><br>${Utils.esc(file.name)} • ${fileSize(file.size)} → ${fileSize(packed.compressed_size)}${packed.encoding==='gzip-base64'?` • hemat ${savedPct}%`:' • tanpa gzip'}<br>Setelah Simpan, dokumen langsung muncul dan upload berjalan di background.`;
      }catch(err){pendingFile=null;input.value='';revokePreview();Utils.toast('File gagal disiapkan: '+err.message,'error')}
      finally{saveBtn.disabled=false}
    };

    saveBtn.onclick=()=>{
      if(!form.reportValidity()||!pendingFile){Utils.toast('File masih disiapkan atau belum dipilih.','error');return}
      const packed=pendingFile.packed,d=Utils.formData(form),now=Utils.isoNow();
      d.id=Utils.id('HTM');d.nama_file=pendingFile.name;d.file_size=String(pendingFile.size);d.original_size=pendingFile.size;
      d.content_sha256=pendingFile.sha256;d.content_encoding=packed.encoding;d.compressed_size=packed.compressed_size;d.payload_sha256=packed.payload_sha256;
      d.fast_upload_v2=true;d.created_by=Auth.session.user.nama;d.created_at=now;d.updated_at=now;
      if(packed.encoding==='gzip-base64')d.html_gzip_base64=packed.html_gzip_base64;else d.html_base64=packed.html_base64;

      const local={
        id:d.id,judul:d.judul,tanggal:d.tanggal,nama_file:d.nama_file,file_size:Number(d.file_size)||0,compressed_size:Number(d.compressed_size)||0,
        content_sha256:d.content_sha256,storage_type:'UPLOAD_PENDING',created_by:d.created_by,created_at:now,updated_at:now,
        upload_status:'UPLOADING',_sync_pending:true,_sync_error:'',public_url:''
      };
      Store.htmlDocuments=[local,...(Store.htmlDocuments||[]).filter(x=>String(x.id)!==String(local.id))];
      Store.lazyLoaded.htmlDocuments=true;FastModuleCache.set('htmlDocuments',{rows:Store.htmlDocuments});Store.persistCache().catch(()=>{});

      revokePreview();pendingFile=null;Utils.closeModal();
      Utils.toast('Dokumen langsung ditambahkan • upload berjalan di latar','success');
      if(location.hash==='#htmlfiles')renderResults();
      setTimeout(()=>runUpload(d),0);
    };
  }

  async function refreshPublic(id){
    try{
      const access=await ensurePublicAccess(id);
      if(location.hash==='#htmlfiles')renderResults();
      Utils.toast('Link publik siap','success');
      return access.meta;
    }catch(e){Utils.toast(String(e?.message||e),'error');return null}
  }
  async function openPublic(id){
    try{
      const {url}=await ensurePublicAccess(id);
      const tab=window.open(url,'_blank','noopener');
      if(!tab)Utils.toast('Tab baru diblokir browser. Izinkan pop-up untuk aplikasi ini.','error');
    }catch(e){Utils.toast(String(e?.message||e),'error')}
  }
  async function copyPublic(id){
    try{
      const {url}=await ensurePublicAccess(id);
      await Utils.copy(url);
    }catch(e){Utils.toast(String(e?.message||e),'error')}
  }

  async function view(id){
    const meta=(Store.htmlDocuments||[]).find(x=>String(x.id)===String(id));
    if(!meta){Utils.toast('Dokumen HTML tidak ditemukan.','error');return}
    try{
      const url=buildPublicUrl(meta);
      if(!url)throw new Error('URL Apps Script /exec belum valid.');
      const tab=window.open(url,'_blank','noopener');
      if(!tab)Utils.toast('Tab baru diblokir browser. Izinkan pop-up untuk aplikasi ini.','error');
    }catch(e){Utils.toast(String(e?.message||e),'error')}
  }

  async function del(id){
    if(!confirm('Hapus dokumen HTML ini dari daftar dan Google Drive?'))return;
    const previous=JSON.parse(JSON.stringify((Store.htmlDocuments||[]).find(x=>String(x.id)===String(id))||null));
    Store.htmlDocuments=(Store.htmlDocuments||[]).filter(x=>String(x.id)!==String(id));FastModuleCache.set('htmlDocuments',{rows:Store.htmlDocuments});
    for(const key of [...viewCache.keys()])if(key.startsWith(String(id)+'|'))viewCache.delete(key);
    Utils.toast('Dokumen dihapus dari daftar • Drive disinkronkan di latar','success');
    if(location.hash==='#htmlfiles')renderResults();
    API.backgroundWrite('deleteHtmlDocument',{id},{collection:'htmlDocuments',operation:'delete',route:'htmlfiles',id,previous,label:'Hapus Dokumen HTML'});
  }

  return {page,bind,openForm,view,del,openPublic,copyPublic,refreshPublic};
})();

/* ================================================================
   INSIGHT TRACKER / CHROME EXTENSION MODULE
================================================================ */
const InsightExtension = (() => {
  const pending=new Map();let extensionAvailable=false,lastVersion='';
  const desktop=()=>window.matchMedia('(min-width: 861px)').matches&&!/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  window.addEventListener('message',event=>{const d=event.data;if(!d||d.source!=='MEDIA_WADUL_GUSE_EXTENSION'||!d.requestId)return;const item=pending.get(d.requestId);if(!item)return;pending.delete(d.requestId);clearTimeout(item.timer);if(d.ok){extensionAvailable=true;lastVersion=d.version||lastVersion;item.resolve(d.data||d)}else item.reject(new Error(d.error||'Extension gagal membaca halaman.'))});
  function request(type,payload={},timeout=45000){return new Promise((resolve,reject)=>{if(!desktop())return reject(new Error('Pembacaan otomatis hanya tersedia pada Chrome desktop. Tampilan data dan input manual tetap dapat digunakan.'));const requestId=Utils.id('EXT');const timer=setTimeout(()=>{pending.delete(requestId);reject(new Error('Extension tidak merespons. Pastikan Insight Reader v1.7.0 terpasang dan aktif.'))},timeout);pending.set(requestId,{resolve,reject,timer});window.postMessage({source:'MEDIA_WADUL_GUSE_APP',type,requestId,payload},'*')})}
  async function ping(){try{const r=await request('PING',{},3500);extensionAvailable=true;lastVersion=r.version||lastVersion;return {available:true,version:lastVersion,capabilities:r.capabilities||[]}}catch{return {available:false,version:'',capabilities:[]}}}
  async function scanUrl(url,context={}){const out=await request('SCAN_URL',{url,context},80000);if(out.status==='login_required')throw new Error('LOGIN_REQUIRED|Silakan login ke '+(out.platform||'platform')+' pada Chrome, lalu ulangi.');if(out.status!=='ok'&&out.status!=='partial')throw new Error(out.message||'Insight tidak dapat dibaca.');return out}
  async function scanComments(url,context={}){const out=await request('SCAN_COMMENTS',{url,context},80000);if(out.status==='login_required')throw new Error('LOGIN_REQUIRED|Silakan login ke '+(out.platform||'platform')+' pada Chrome, lalu ulangi.');if(out.status!=='ok'&&out.status!=='partial')throw new Error(out.message||'Komentar tidak dapat dibaca.');return out}
  async function diagnostic(url,context={}){return request('DIAGNOSTIC',{url,context},80000)}
  return {isDesktop:desktop,ping,scanUrl,scanComments,diagnostic,get available(){return extensionAvailable},get version(){return lastVersion}};
})();

const InsightTracker = (() => {
  let result={rows:[],groups:[],total:0,total_links:0,page:1,total_pages:1,summary:{}},filters={search:'',platform:'',status:'',page:1,limit:10},loading=false,loadSeq=0,activeLoadSeq=0,indexState={rows:[],loaded:false,loading:false,loadedAt:0,error:'',pendingRefresh:false},extState={available:false,version:''},busyLinks=new Set(),bulkUpdating=false;
  const briefCache=new Map(),briefRequests=new Map(),BRIEF_CACHE_TTL=180000;
  function cachedBrief(briefId){const key=String(briefId||''),entry=briefCache.get(key);if(!entry)return null;if(Date.now()-entry.at>BRIEF_CACHE_TTL)return null;return entry.data}
  function mergeBriefCache(briefId,patch,full=false){const key=String(briefId||''),prev=briefCache.get(key)?.data||{};const data={...prev,...patch};if(Array.isArray(patch?.links))data.links=patch.links;if(Array.isArray(patch?.snapshots))data.snapshots=patch.snapshots;if(full)data._full=true;briefCache.set(key,{at:Date.now(),data});return data}
  function peekBriefInsight(briefId){return cachedBrief(briefId)}
  function peekBriefLinks(briefId){const data=cachedBrief(briefId);return data&&Array.isArray(data.links)?data.links:null}
  function cacheBriefLinks(briefId,links){const id=String(briefId||'');if(!id)return;const normalized=(links||[]).map(x=>({...x,brief_id:id}));mergeBriefCache(id,{links:normalized},false)}
  function invalidateBrief(briefId){briefCache.delete(String(briefId||''))}
  async function requestOnce(key,fn){if(briefRequests.has(key))return briefRequests.get(key);const p=Promise.resolve().then(fn).finally(()=>briefRequests.delete(key));briefRequests.set(key,p);return p}
  const METRICS=[['views','Views'],['reach','Reach'],['impressions','Impressions'],['viewers','Viewers'],['interactions','Interactions'],['accounts_engaged','Accounts Engaged'],['likes','Likes'],['comments','Comments'],['shares','Shares'],['saves','Saves'],['watch_time_seconds','Total Watch Time (detik)'],['avg_watch_time_seconds','Rata-rata Watch Time (detik)'],['completion_rate','Completion Rate (%)'],['followers_gained','Follower Baru / Follows'],['profile_visits','Kunjungan Profil'],['profile_activity','Profile Activity'],['clicks','Klik'],['external_link_taps','External Link Taps'],['business_address_taps','Business Address Taps'],['subscribers_gained','Subscriber Baru'],['followers_view_pct','Views Followers (%)'],['non_followers_view_pct','Views Non-followers (%)'],['followers_interaction_pct','Interaksi Followers (%)'],['non_followers_interaction_pct','Interaksi Non-followers (%)'],['views_from_home','Views dari Home'],['views_from_other','Views dari Other'],['views_from_profile','Views dari Profile']];
  function defaultSettings(){return {targets:{global:{realistis:25000,optimis:60000,ambisius:120000},categories:{Video:{realistis:30000,optimis:75000,ambisius:150000},Carousel:{realistis:15000,optimis:35000,ambisius:70000},'Single Post':{realistis:10000,optimis:25000,ambisius:50000},Live:{realistis:20000,optimis:50000,ambisius:100000}}},scoring:{weights:{target:40,engagement:25,share:15,save:10,completion:10},grades:{A:85,B:70,C:55,D:40},benchmarks:{Instagram:{engagement:5,share:1,save:1,completion:35},TikTok:{engagement:8,share:1.5,save:2,completion:35},YouTube:{engagement:4,share:0.5,save:0,completion:45},Facebook:{engagement:5,share:1,save:0.5,completion:30}}},auto_update_hours:0}}
  function settings(){return Store.systemSettings?.insight_tracker||defaultSettings()}
  function detectPlatform(url){const s=String(url||'').toLowerCase();if(/instagram\.com/.test(s))return 'Instagram';if(/tiktok\.com/.test(s))return 'TikTok';if(/youtube\.com|youtu\.be/.test(s))return 'YouTube';if(/facebook\.com|fb\.watch/.test(s))return 'Facebook';if(/(?:^|\/\/)(?:www\.)?(?:x\.com|twitter\.com)/.test(s))return 'X';if(/threads\.net/.test(s))return 'Threads';return /^https?:\/\//.test(s)?'Website':'Lainnya'}
  function defaultTargetsForBrief(b={}){const cfg=settings().targets||{},cat=cfg.categories?.[b.kategori_konten]||{},g=cfg.global||{};return {realistis:Number(cat.realistis||g.realistis)||0,optimis:Number(cat.optimis||g.optimis)||0,ambisius:Number(cat.ambisius||g.ambisius)||0}}
  function targetValue(b,key){const d=defaultTargetsForBrief(b);return Number(b['target_'+key])||d[key]||0}
  function applyDefaultTargets(form,notify=false){const d=defaultTargetsForBrief({kategori_konten:form.elements.kategori_konten?.value});['realistis','optimis','ambisius'].forEach(k=>{if(form['target_'+k])form['target_'+k].value=d[k]||0});if(notify)Utils.toast('Target default diterapkan','success')}
  function platformClass(p){return 'platform-'+String(p||'lainnya').toLowerCase().replace(/[^a-z]/g,'')}
  function canAutoUpdatePlatform(platform){return ['Instagram','TikTok','YouTube','Facebook'].includes(String(platform||''))}
  function parseContentDescriptor(url){const value=String(url||'').trim(),platform=detectPlatform(value);let type='Halaman',contentId='',valid=false,requiresResolve=false;try{const u=new URL(value),host=u.hostname.toLowerCase().replace(/^www\./,'');valid=u.protocol==='https:';if(platform==='Instagram'){const m=u.pathname.match(/\/(reel|p|tv)\/([^/?#]+)/i);if(m){type=m[1].toLowerCase()==='p'?'Post':m[1].toLowerCase()==='reel'?'Reel':'Video';contentId=m[2]}}else if(platform==='TikTok'){const m=u.pathname.match(/\/(video|photo|slideshow|v)\/(\d+)/i);if(m){type=['photo','slideshow'].includes(m[1].toLowerCase())?'Foto/Carousel':'Video';contentId=m[2]}else if(/^(?:vm\.|vt\.)?tiktok\.com$/.test(host)&&/^\/t\//i.test(u.pathname)||/^(?:vm|vt)\.tiktok\.com$/.test(host)){type='Link Pendek';valid=true;requiresResolve=true}else valid=false}else if(platform==='YouTube'){const m=u.searchParams.get('v')||u.pathname.match(/\/(?:shorts|live)\/([^/?#]+)/i)?.[1]||(u.hostname.includes('youtu.be')?u.pathname.split('/').filter(Boolean)[0]:'');if(m){type=u.pathname.includes('/shorts/')?'Shorts':u.pathname.includes('/live/')?'Live':'Video';contentId=m}}else if(platform==='Facebook'){type=/reel/i.test(u.pathname)?'Reel':/videos?/i.test(u.pathname)?'Video':'Post';contentId=(u.pathname.match(/(?:videos?|reel)\/(\d+)/i)||[])[1]||''}}catch{}if(['Instagram','YouTube'].includes(platform)&&!contentId)valid=false;if(platform==='TikTok'&&!contentId&&!requiresResolve)valid=false;return {valid,platform,type,content_id:contentId,requires_resolve:requiresResolve,url:value}}
  const SCREENSHOT_AI_MAX_INPUT=10*1024*1024,SCREENSHOT_AI_MAX_DIM=1920;
  function screenshotMetricSummary(metrics={}){
    const picks=[['views','Views'],['reach','Reach'],['interactions','Interaksi'],['likes','Likes'],['comments','Komentar'],['shares','Share'],['saves','Simpan'],['profile_visits','Profile Visit']];
    return picks.filter(([k])=>metrics[k]!==undefined&&metrics[k]!==null&&metrics[k]!=='').slice(0,8).map(([k,l])=>`<span class="badge badge-gray">${l}: ${Utils.num(metrics[k])}</span>`).join('');
  }
  function screenshotBoxHtml(prefix='insightScreenshot'){
    return `<div class="insight-ai-drop" id="${prefix}Drop" tabindex="0"><input id="${prefix}Input" type="file" accept="image/png,image/jpeg,image/webp" hidden><strong>📸 Paste / Upload Screenshot Insight</strong><span>Ctrl+V screenshot, klik untuk pilih file, atau drag & drop. AI otomatis mengenali platform dan metrik yang terlihat.</span><img id="${prefix}Preview" class="insight-ai-preview" alt="Preview screenshot"><div id="${prefix}State" class="insight-ai-state">Belum ada screenshot.</div><div id="${prefix}Result" class="insight-ai-result"></div></div>`;
  }
    async function prepareScreenshotFile(file){
    if(!file||!/^image\//i.test(file.type||''))throw new Error('File harus berupa gambar screenshot.');
    if(file.size>SCREENSHOT_AI_MAX_INPUT)throw new Error('Screenshot terlalu besar. Maksimal 10 MB.');

    let source=null,width=0,height=0,dispose=()=>{};
    if(typeof createImageBitmap==='function'){
      source=await createImageBitmap(file);width=source.width;height=source.height;dispose=()=>source.close?.();
    }else{
      source=await new Promise((resolve,reject)=>{
        const img=new Image(),url=URL.createObjectURL(file);
        img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};
        img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Screenshot gagal dibuka.'))};
        img.src=url;
      });
      width=source.naturalWidth||source.width;height=source.naturalHeight||source.height;
    }

    const allowedMime=/^image\/(png|jpeg|webp)$/i.test(file.type||''),maxSide=Math.max(width,height);
    if(allowedMime&&file.size<=900*1024&&maxSide<=2400){
      dispose();
      const base64=await new Promise((resolve,reject)=>{
        const fr=new FileReader();fr.onload=()=>resolve(String(fr.result||'').split(',')[1]||'');fr.onerror=()=>reject(new Error('Screenshot gagal dibaca.'));fr.readAsDataURL(file)
      });
      return {blob:file,base64,mime_type:file.type.toLowerCase(),width,height,original_name:file.name||'clipboard',compressed_size:file.size,passthrough:true};
    }

    const scale=Math.min(1,SCREENSHOT_AI_MAX_DIM/Math.max(width,height)),w=Math.max(1,Math.round(width*scale)),h=Math.max(1,Math.round(height*scale)),canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx){dispose();throw new Error('Browser gagal menyiapkan screenshot.')}
    ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(source,0,0,w,h);dispose();
    const encode=q=>new Promise(r=>canvas.toBlob(r,'image/jpeg',q));
    let blob=await encode(.82);if(!blob)throw new Error('Screenshot gagal dikompres.');
    if(blob.size>1.15*1024*1024)blob=await encode(.70);
    if(blob.size>1.15*1024*1024)blob=await encode(.60);
    const base64=await new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(String(fr.result||'').split(',')[1]||'');fr.onerror=()=>reject(new Error('Screenshot gagal dibaca.'));fr.readAsDataURL(blob)});
    return {blob,base64,mime_type:'image/jpeg',width:w,height:h,original_name:file.name||'clipboard.jpg',compressed_size:blob.size,passthrough:false};
  }
  async function submitScreenshotAnalysis(prepared,context='tracker',onProgress=null){
    const request_id=Utils.id('IAI');
    const payload={request_id,mime_type:prepared.mime_type,image_base64:prepared.base64,width:prepared.width,height:prepared.height,context};
    const body=JSON.stringify({action:'analyzeInsightScreenshot',payload,token:Auth.session?.token||''});
    let sentCount=0,serverSeen=false,started=Date.now(),nextDelay=1800;

    const send=()=>{
      sentCount++;
      onProgress?.(sentCount===1?'Mengirim screenshot ke server…':'Mengirim ulang screenshot sekali…','busy');
      fetch(Config.data.apiUrl,{method:'POST',mode:'no-cors',credentials:'omit',redirect:'follow',headers:{'Content-Type':'text/plain;charset=utf-8'},body}).catch(()=>{});
    };
    send();

    const deadline=Date.now()+85000;
    while(Date.now()<deadline){
      await new Promise(r=>setTimeout(r,nextDelay));
      nextDelay=Math.min(3500,Math.round(nextDelay*1.18));
      try{
        const state=await API.call('getInsightScreenshotAnalysis',{request_id},{skipQueue:true,fastFail:true,jsonpTimeoutMs:6500});
        const status=String(state?.status||'WAITING').toUpperCase();

        if(status!=='WAITING')serverSeen=true;
        if(status==='RECEIVED')onProgress?.('Screenshot diterima server. Menyiapkan AI…','busy');
        if(status==='PROCESSING'){
          const phase=String(state?.phase||'gemini');
          const progressText={
            gemini:'AI sedang membaca screenshot…',
            gemini_retry:'Gemini sedang padat • mencoba ulang otomatis…',
            gemini_fallback:'Model utama sibuk • mencoba model Gemini cadangan…',
            normalize:'Memproses hasil AI…'
          }[phase]||'Memproses hasil AI…';
          onProgress?.(progressText,'busy');
        }
        if(status==='READY')return state.analysis||{};
        if(status==='ERROR')throw new Error(state.error||'AI gagal membaca screenshot.');

        // POST no-cors tidak punya response yang bisa dibaca browser.
        // Jika setelah 7 detik server belum pernah melihat request, kirim ulang SEKALI.
        if(!serverSeen&&sentCount<2&&Date.now()-started>7000)send();
      }catch(e){
        const msg=String(e?.message||e);
        if(!/timeout|koneksi|network|menghubungi|jsonp/i.test(msg))throw e;
      }
    }
    throw new Error(serverSeen
      ? 'AI belum menyelesaikan analisis dalam 85 detik. Sistem sudah mencoba retry/fallback otomatis.'
      : 'Apps Script tidak menerima screenshot. Pastikan deployment GS terbaru aktif dan koneksi tidak diblokir.');
  }
  function bindScreenshotBox(root,prefix,onResult,{context='tracker'}={}){
    const drop=Utils.q('#'+prefix+'Drop',root||document),input=Utils.q('#'+prefix+'Input',root||document),preview=Utils.q('#'+prefix+'Preview',root||document),state=Utils.q('#'+prefix+'State',root||document),resultBox=Utils.q('#'+prefix+'Result',root||document);
    if(!drop||!input)return;
    let busy=false,objectUrl='';
    const setState=(text,cls='')=>{state.className='insight-ai-state'+(cls?' '+cls:'');state.textContent=text};
    const analyze=async file=>{
      if(busy)return;busy=true;drop.classList.remove('drag');resultBox.innerHTML='';setState('Menyiapkan screenshot…','busy');
      try{
        const prepared=await prepareScreenshotFile(file);
        if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(prepared.blob);preview.src=objectUrl;preview.classList.add('show');
        setState(`${prepared.passthrough?'Screenshot siap • resolusi asli':'Screenshot dikompres'} • ${Math.round(prepared.compressed_size/1024)} KB • ${prepared.width}×${prepared.height}`,'busy');
        const analysis=await submitScreenshotAnalysis(prepared,context,(text,cls)=>setState(text,cls)),metrics=analysis.metrics||{};
        setState(`AI berhasil membaca ${analysis.platform||'platform'} • ${Math.round(Number(analysis.confidence)||0)}% confidence • BELUM TERSIMPAN`,'ok');
        resultBox.innerHTML=screenshotMetricSummary(metrics)||'<span class="badge badge-orange">Tidak ada metrik numerik yang terbaca</span>';
        await onResult?.(analysis,{prepared});
      }catch(e){setState(String(e.message||e),'error');Utils.toast('AI Screenshot: '+String(e.message||e),'error')}
      finally{busy=false;input.value=''}
    };
    input.onchange=()=>{const f=input.files?.[0];if(f)analyze(f)};
    drop.onclick=e=>{if(!e.target.closest('input'))input.click()};
    drop.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}};
    ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('drag')}));
    ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('drag')}));
    drop.addEventListener('drop',e=>{const f=[...(e.dataTransfer?.files||[])].find(x=>/^image\//i.test(x.type));if(f)analyze(f)});
    const paste=e=>{const f=[...(e.clipboardData?.files||[])].find(x=>/^image\//i.test(x.type))||[...(e.clipboardData?.items||[])].find(x=>x.kind==='file'&&/^image\//i.test(x.type))?.getAsFile();if(f){e.preventDefault();analyze(f)}};
    drop.addEventListener('paste',paste);
    const form=drop.closest('form');if(form&&!form.dataset.insightPasteBound){form.dataset.insightPasteBound='1';form.addEventListener('paste',paste)}
  }
  function validPublicContentUrl(url){
    const s=String(url||'').trim();if(!s||/instagram\.com\/insights\//i.test(s)||/analytics|studio|dashboard|settings/i.test(s))return false;
    return parseContentDescriptor(s).valid;
  }
  function bestPublicationRow(form,analysis,preferredRow=null){
    const rows=Utils.qa('.publication-row',form);if(!rows.length)return null;
    if(preferredRow&&rows.includes(preferredRow))return preferredRow;

    const publicUrl=String(analysis.public_content_url||''),platform=String(analysis.platform||''),contentId=parseContentDescriptor(publicUrl).content_id||'';
    let row=publicUrl?rows.find(r=>String(r.querySelector('.publication-url')?.value||'').replace(/\/$/,'')===publicUrl.replace(/\/$/,'')):null;
    if(!row&&contentId)row=rows.find(r=>parseContentDescriptor(r.querySelector('.publication-url')?.value||'').content_id===contentId);

    if(!row&&analysis.account_label&&platform){
      const account=String(analysis.account_label).toLowerCase();
      const matches=rows.filter(r=>{
        const p=r.querySelector('.publication-platform')?.value||detectPlatform(r.querySelector('.publication-url')?.value||'');
        const a=String(r.querySelector('.publication-account')?.value||'').toLowerCase();
        return p===platform&&a&&(a.includes(account)||account.includes(a));
      });
      if(matches.length===1)row=matches[0];
    }

    if(!row&&platform){
      const matches=rows.filter(r=>(r.querySelector('.publication-platform')?.value||detectPlatform(r.querySelector('.publication-url')?.value||''))===platform);
      if(matches.length===1)row=matches[0];
    }

    if(!row){
      const empty=rows.filter(r=>!String(r.querySelector('.publication-url')?.value||'').trim());
      if(empty.length===1)row=empty[0];
    }
    if(!row&&rows.length===1)row=rows[0];
    return row||null;
  }
  function applyScreenshotToBrief(form,analysis,preferredRow=null){
    const metrics=analysis.metrics||{},row=bestPublicationRow(form,analysis,preferredRow);
    if(row){
      const platform=row.querySelector('.publication-platform'),url=row.querySelector('.publication-url'),account=row.querySelector('.publication-account'),publicUrl=String(analysis.public_content_url||'');
      if(platform&&analysis.platform)platform.value=analysis.platform;
      if(account&&!account.value&&analysis.account_label)account.value=analysis.account_label;
      if(url&&!url.value&&validPublicContentUrl(publicUrl))url.value=publicUrl;
      row.dataset.aiMetrics=JSON.stringify(metrics);
      row.dataset.aiScanMeta=JSON.stringify({source:'screenshot_ai',confidence_score:Number(analysis.confidence)||0,validation_status:Number(analysis.confidence)>=80?'trusted':'review',raw:{screenshot_ai:analysis},metric_evidence:{screenshot:{label:'AI membaca screenshot insight',confidence:Number(analysis.confidence)||0}},audit_summary:{note:analysis.summary||'',warnings:analysis.warnings||[]}});
      validateRow(row,true);updatePublicationCount(form);
      const status=row.querySelector('.link-status');if(status){status.className='link-status ok';status.textContent=`📸 AI SS: ${analysis.platform||'-'} • ${Object.keys(metrics).length} metrik terbaca${url?.value?'':' • tambahkan link publikasi sebelum Simpan'}`}
    }
    const primary=Number(metrics.reach||metrics.views||metrics.impressions||0);
    if(form.elements.insight_reach&&primary)form.elements.insight_reach.value=primary;
    if(form.elements.hasil_performa&&analysis.summary){
      const tag=`AI Screenshot (${analysis.platform||'Platform'}): ${analysis.summary}`,cur=String(form.elements.hasil_performa.value||'').trim();
      if(!cur)form.elements.hasil_performa.value=tag;else if(!cur.includes(tag))form.elements.hasil_performa.value=cur+'\n'+tag;
    }
    return row;
  }
  function briefScreenshotBoxHtml(){
    return `<div class="brief-insight-ai-box"><h4>📸 Input Insight dari Screenshot AI</h4><p>Paste screenshot insight saat edit Brief. AI memilih link secara otomatis hanya jika cocok dengan yakin. Jika Brief punya beberapa link platform yang sama, pilih target terlebih dahulu agar metrik tidak masuk ke konten yang salah.</p><div class="form-group" style="margin-bottom:10px"><label>Target Link untuk Screenshot</label><select class="select" id="briefInsightAiTarget"><option value="">AI pilih otomatis</option></select></div>${screenshotBoxHtml('briefInsightAi')}</div>`;
  }
  function bindBriefScreenshotAi(form){
    const select=Utils.q('#briefInsightAiTarget',form);
    const refreshTargets=()=>{
      if(!select)return;
      const current=select.value,rows=Utils.qa('.publication-row',form);
      select.innerHTML='<option value="">AI pilih otomatis</option>'+rows.map((row,i)=>{
        const url=String(row.querySelector('.publication-url')?.value||'').trim(),platform=row.querySelector('.publication-platform')?.value||detectPlatform(url),account=String(row.querySelector('.publication-account')?.value||'').trim();
        return `<option value="${i}">${Utils.esc(platform||'Link')} • ${Utils.esc(account||url||('Link '+(i+1)))}</option>`;
      }).join('');
      if([...select.options].some(o=>o.value===current))select.value=current;
    };
    refreshTargets();
    const builder=Utils.q('.publication-builder',form);
    if(builder)builder.addEventListener('input',Utils.debounce(refreshTargets,120));

    bindScreenshotBox(form,'briefInsightAi',async analysis=>{
      const rows=Utils.qa('.publication-row',form),selected=select&&select.value!==''?rows[Number(select.value)]||null:null;
      const row=applyScreenshotToBrief(form,analysis,selected);
      if(row){
        if(select)select.value=String(rows.indexOf(row));
        Utils.toast(`Screenshot ${analysis.platform||''} dibaca AI • diterapkan ke link yang dipilih`,'success');
      }else{
        Utils.toast(`Screenshot ${analysis.platform||''} berhasil dibaca, tetapi target link ambigu. Pilih Target Link lalu paste ulang agar metrik tidak salah masuk.`,'warning');
      }
    },{context:'brief'});
  }
  function publicationRowHtml(link={}){const p=link.platform||detectPlatform(link.url),desc=parseContentDescriptor(link.url||''),identity=desc.content_id?' • ID '+Utils.esc(desc.content_id):desc.requires_resolve?' • ID dideteksi saat update':'';return `<div class="publication-row" data-link-id="${Utils.esc(link.id||'')}"><select class="select publication-platform" data-platform="${Utils.esc(p)}" aria-label="Platform terdeteksi"><option value="Instagram" ${p==='Instagram'?'selected':''}>Instagram</option><option value="TikTok" ${p==='TikTok'?'selected':''}>TikTok</option><option value="YouTube" ${p==='YouTube'?'selected':''}>YouTube</option><option value="Facebook" ${p==='Facebook'?'selected':''}>Facebook</option><option value="X" ${p==='X'?'selected':''}>X / Twitter</option><option value="Threads" ${p==='Threads'?'selected':''}>Threads</option><option value="Website" ${p==='Website'?'selected':''}>Website / Portal Berita</option><option value="Lainnya" ${p==='Lainnya'?'selected':''}>Platform Lainnya</option></select><input class="input publication-url" type="url" value="${Utils.esc(link.url||'')}" placeholder="Tempel link konten..."><input class="input publication-account" value="${Utils.esc(link.account_label||'')}" placeholder="Nama akun / kanal"><div class="publication-actions"><button type="button" class="btn btn-sm btn-soft scan-publication">✓ Validasi</button><button type="button" class="btn btn-sm btn-danger remove-publication">✕</button></div><div class="link-status ${desc.valid?'ok':''}">${desc.valid?`Terdeteksi: ${desc.platform} • ${desc.type}${identity}`:'Tempel link; platform dan jenis konten akan diberi label otomatis.'}</div></div>`}
  function publicationBuilderHtml(links=[]){const rows=links.length?links:[{}];return `<div class="publication-builder"><div id="publicationRows">${rows.map(publicationRowHtml).join('')}</div><div class="publication-count-note"><button type="button" class="btn btn-sm btn-soft" id="addPublicationLink">＋ Tambah Link Platform</button><span id="publicationCountLabel">${links.length||0} link terisi</span></div></div>`}
  function updatePublicationCount(form){const label=Utils.q('#publicationCountLabel',form);if(label)label.textContent=`${Utils.qa('.publication-url',form).filter(x=>String(x.value||'').trim()).length} link terisi`}
  function validateRow(row,silent=false){const input=row.querySelector('.publication-url'),desc=parseContentDescriptor(input.value),status=row.querySelector('.link-status'),platform=row.querySelector('.publication-platform');platform.value=desc.platform;platform.dataset.platform=desc.platform;if(!input.value.trim()){status.className='link-status';status.textContent='Tempel link; platform dan jenis konten akan diberi label otomatis.';return false}if(!desc.valid){status.className='link-status error';status.textContent=desc.platform==='TikTok'?'Link TikTok harus berupa video, foto/carousel, atau link pendek resmi.':'Link platform belum dikenali atau jenis halaman tidak didukung.';if(!silent)Utils.toast(status.textContent,'error');return false}const identity=desc.content_id?' • ID '+desc.content_id:desc.requires_resolve?' • ID dideteksi saat update':'';status.className='link-status ok';status.textContent=`Terdeteksi: ${desc.platform} • ${desc.type}${identity}`;if(!silent)Utils.toast(`${desc.platform} terdeteksi dan link valid.`,'success');return true}
  function bindPublicationBuilder(form,rebind=false){const wrap=Utils.q('#publicationRows',form);if(!wrap)return;if(!rebind){Utils.q('#addPublicationLink',form).onclick=()=>{wrap.insertAdjacentHTML('beforeend',publicationRowHtml({}));updatePublicationCount(form)}}if(wrap.dataset.bound)return;wrap.dataset.bound='1';Utils.qa('.publication-row',wrap).forEach(row=>validateRow(row,true));updatePublicationCount(form);wrap.addEventListener('click',e=>{const row=e.target.closest('.publication-row');if(!row)return;if(e.target.closest('.remove-publication')){if(Utils.qa('.publication-row',wrap).length>1)row.remove();else{row.querySelector('.publication-url').value='';row.querySelector('.publication-account').value='';validateRow(row,true)}updatePublicationCount(form);return}if(e.target.closest('.scan-publication'))validateRow(row)});wrap.addEventListener('input',Utils.debounce(e=>{if(!e.target.classList.contains('publication-url'))return;validateRow(e.target.closest('.publication-row'),true);updatePublicationCount(form)},180))}
  function validatePublicationLinks(form){let ok=true;Utils.qa('.publication-row',form).forEach(row=>{const value=String(row.querySelector('.publication-url')?.value||'').trim();if(value&&!validateRow(row,true))ok=false});return ok}
  function collectPublicationLinks(form){const seen=new Set();return Utils.qa('.publication-row',form).map(row=>{const url=row.querySelector('.publication-url').value.trim(),desc=parseContentDescriptor(url),out={id:row.dataset.linkId||'',platform:row.querySelector('.publication-platform')?.value||desc.platform,url,account_label:row.querySelector('.publication-account').value.trim(),content_type:desc.type,content_id:desc.content_id};try{if(row.dataset.aiMetrics)out._initial_metrics=JSON.parse(row.dataset.aiMetrics);if(row.dataset.aiScanMeta)out._scan_meta=JSON.parse(row.dataset.aiScanMeta)}catch(_){}return out}).filter(x=>{const key=x.url.replace(/\/$/,'').toLowerCase();if(!x.url||seen.has(key))return false;seen.add(key);return true})}
  async function getLinks(briefId,{force=false}={}){const cached=!force?peekBriefLinks(briefId):null;if(Array.isArray(cached))return cached;return requestOnce('links:'+briefId,async()=>{const r=await API.call('getPublicationLinks',{brief_id:briefId});const rows=r.rows||[];mergeBriefCache(briefId,{links:rows},false);return rows})}
  async function getBriefInsight(briefId,{force=false}={}){const cached=!force?peekBriefInsight(briefId):null;if(cached?._full)return cached;return requestOnce('insight:'+briefId,async()=>{const data=await API.call('getBriefInsight',{brief_id:briefId});return mergeBriefCache(briefId,data||{links:[],snapshots:[],aggregate:{}},true)})}
  function prefetchBrief(briefId){if(!briefId)return;getBriefInsight(briefId).catch(()=>{})}
  function metricBoxes(metrics={}){const picks=[['views','Views'],['reach','Reach'],['likes','Likes'],['comments','Komentar'],['shares','Share'],['saves','Simpan'],['avg_watch_time_seconds','Avg Watch'],['completion_rate','Completion']];return picks.map(([k,l])=>{const v=metrics[k];return `<div class="metric-box"><span>${l}</span><strong>${v===null||v===undefined||v===''?'-':Utils.num(v)}${k==='completion_rate'&&v!==undefined?'%':''}</strong></div>`}).join('')}
  function briefInsightSummaryHtml(data){const links=data?.links||[];if(!links.length)return '<p class="brief-detail-copy">Belum ada link publikasi.</p>';return `<div class="insight-platform-section">${links.map(link=>`<div class="brief-platform-card"><div class="brief-platform-head"><div><span class="platform-chip ${platformClass(link.platform)}">${Utils.esc(link.platform)}</span><div class="brief-platform-url">${Utils.esc(link.account_label||'')} • ${Utils.esc(link.url)}</div></div><span class="score-badge score-${Utils.esc(link.grade||'')}">${Utils.esc(link.grade||'-')}</span></div><div class="brief-platform-metrics">${[['views','Views'],['reach','Reach'],['likes','Likes'],['comments','Komentar'],['shares','Share'],['saves','Simpan']].map(([k,l])=>`<span class="badge badge-gray">${l}: ${link.last_metrics?.[k]===undefined?'-':Utils.num(link.last_metrics[k])}</span>`).join('')}</div><div class="brief-platform-actions"><button class="btn btn-sm" data-action="open-link" data-url="${Utils.esc(link.url)}">Buka</button>${InsightExtension.isDesktop()?`<button class="btn btn-sm btn-primary" data-action="update-insight-link" data-id="${link.id}">🔄 Update Insight</button>`:''}<button class="btn btn-sm btn-primary" data-action="screenshot-insight" data-id="${link.id}">📸 SS AI</button><button class="btn btn-sm btn-soft" data-action="manual-insight-link" data-id="${link.id}">Input Manual</button></div><div class="cell-sub">Update terakhir: ${link.last_updated_at?Utils.formatDateTime(link.last_updated_at):'Belum pernah'} • Sumber: ${Utils.esc(link.last_source||'-')}${link.last_confidence!==undefined&&link.last_confidence!==''?' • Kepercayaan '+Math.round(Number(link.last_confidence)||0)+'%':''}</div></div>`).join('')}</div>`}
  function briefLinksHtml(data,b){const links=data?.links||[];if(!links.length&&b?.link_konten)links.push({platform:detectPlatform(b.link_konten),url:b.link_konten,last_metrics:{}});if(!links.length)return '<div class="brief-link-box"><div><span>Link Publikasi</span><strong>Belum diisi</strong></div></div>';return links.map(x=>`<div class="brief-link-box"><div><span>${Utils.esc(x.platform)}${x.account_label?' • '+Utils.esc(x.account_label):''}</span><strong title="${Utils.esc(x.url)}">${Utils.esc(x.url)}</strong></div><button class="btn btn-sm" data-action="open-link" data-url="${Utils.esc(x.url)}">Buka ↗</button></div>`).join('')}
  function trackerStatusBadge(link={}){
    const status=String(link.tracker_status||'never');
    if(link._sync_pending)return '<span class="badge badge-orange">⏳ Menyimpan ke server</span>';
    if(link._sync_error)return '<span class="badge badge-red">Gagal Sync</span>';
    if(status==='connected')return '<span class="badge badge-green">Terupdate</span>';
    if(status==='review')return '<span class="badge badge-orange">Perlu Periksa</span>';
    if(status==='error')return '<span class="badge badge-red">Gagal</span>';
    if(link.manual_only)return '<span class="badge badge-gray">Manual saja</span>';
    return '<span class="badge badge-gray">Belum update</span>';
  }
  function buildGroups(rows=[]){
    const map=new Map(),order=[];
    (rows||[]).forEach(link=>{
      const code=String(link.brief_code||link.brief_id||'TANPA-BRIEF');
      if(!map.has(code)){
        map.set(code,{brief_id:code,brief_title:String(link.brief_title||''),links:[],last_updated_at:''});
        order.push(code);
      }
      const group=map.get(code);
      group.links.push(link);
      const stamp=String(link.last_updated_at||link.updated_at||link.created_at||'');
      if(stamp>String(group.last_updated_at||''))group.last_updated_at=stamp;
      if(!group.brief_title&&link.brief_title)group.brief_title=String(link.brief_title);
    });
    order.sort((a,b)=>String(map.get(b)?.last_updated_at||'').localeCompare(String(map.get(a)?.last_updated_at||'')));
    return order.map(k=>map.get(k));
  }
  function insightMetricCell(link,key){
    const value=link?.last_metrics?.[key];
    return value===undefined||value===null||value===''?'-':Utils.num(value);
  }
  function tableHtml(groups=[]){
    const rows=(groups||[]).map(group=>{
      const links=(group.links||[]).map(link=>{
        const busy=busyLinks.has(String(link.id)),auto=canAutoUpdatePlatform(link.platform)&&InsightExtension.isDesktop();
        return `<tr>
          <td><span class="platform-chip ${platformClass(link.platform)}">${Utils.esc(link.platform||'-')}</span><div class="cell-sub">${Utils.esc(link.account_label||'Akun belum diisi')}</div></td>
          <td class="url-cell"><a href="${Utils.esc(link.url||'#')}" target="_blank" rel="noopener">${Utils.esc(link.url||'-')}</a></td>
          <td>${trackerStatusBadge(link)}${link.last_confidence!==undefined&&link.last_confidence!==''?`<div class="cell-sub">${Math.round(Number(link.last_confidence)||0)}% confidence</div>`:''}</td>
          <td class="metric-cell">${insightMetricCell(link,'views')}</td>
          <td class="metric-cell">${insightMetricCell(link,'reach')}</td>
          <td class="metric-cell">${insightMetricCell(link,'likes')}</td>
          <td class="metric-cell">${insightMetricCell(link,'comments')}</td>
          <td class="metric-cell">${insightMetricCell(link,'shares')}</td>
          <td class="metric-cell">${insightMetricCell(link,'saves')}</td>
          <td class="insight-score-cell"><span class="score-badge score-${Utils.esc(link.grade||'')}">${Utils.esc(link.grade||'-')}</span></td>
          <td class="insight-update-cell"><div class="cell-sub">${link.last_updated_at?Utils.formatDateTime(link.last_updated_at):'Belum pernah'}</div><div class="cell-sub">${Utils.esc(link.last_source||'-')}</div>${link.last_error?`<div class="cell-sub" style="color:#b91c1c">${Utils.esc(link.last_error)}</div>`:''}</td>
          <td><div class="insight-table-actions">
            <button class="btn btn-sm" data-action="open-link" data-url="${Utils.esc(link.url||'')}">Buka</button>
            <button class="btn btn-sm btn-primary" data-action="screenshot-insight" data-id="${Utils.esc(link.id)}">📸 SS AI</button>
            <button class="btn btn-sm btn-soft" data-action="manual-insight-link" data-id="${Utils.esc(link.id)}">Manual</button>
            ${auto?`<button class="btn btn-sm btn-primary" ${busy?'disabled':''} data-action="update-insight-link" data-id="${Utils.esc(link.id)}">${busy?'Membaca…':'🔄 Insight'}</button>`:''}
          </div></td>
        </tr>`;
      }).join('');
      return `<tr class="insight-group-row"><td colspan="12"><span class="insight-brief-code">${Utils.esc(group.brief_id||'-')}</span><strong>${Utils.esc(group.brief_title||'Brief tanpa judul')}</strong><span class="cell-sub" style="margin-left:8px">${Utils.num((group.links||[]).length)} link</span></td></tr>${links}`;
    }).join('');
    return `<div class="table-wrap insight-desktop-table"><table class="insight-table"><thead><tr><th>Platform / Akun</th><th>URL</th><th>Status</th><th>Views</th><th>Reach</th><th>Likes</th><th>Komentar</th><th>Share</th><th>Simpan</th><th>Nilai</th><th>Update</th><th>Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function mobileGroupsHtml(groups=[]){
    return `<div class="insight-mobile-groups">${(groups||[]).map(group=>`<section class="insight-mobile-group"><div class="insight-mobile-group-head"><div><span class="insight-brief-code">${Utils.esc(group.brief_id||'-')}</span><h4>${Utils.esc(group.brief_title||'Brief tanpa judul')}</h4></div><span class="badge badge-gray">${Utils.num((group.links||[]).length)} link</span></div><div class="insight-mobile-group-body">${(group.links||[]).map(link=>cardHtml(link)).join('')}</div></section>`).join('')}</div>`;
  }

  function page(){
    const desktop=InsightExtension.isDesktop();
    return `<div class="section-row"><div class="section-title"><h3>Insight Tracker</h3><p>Insight multi-platform, komentar, validasi, dan audit tanpa API media sosial.</p></div><div class="actions">${desktop?'<span id="extensionStatus" class="extension-status">Memeriksa extension...</span><button class="btn" data-action="test-insight-extension">🧪 Tes Extension</button>':'<span class="extension-status warn">Mode lihat & manual</span>'}<button class="btn btn-primary" data-action="screenshot-insight">📸 Input SS Insight</button><button class="btn" data-action="export-insight-audit">⇩ Export Audit</button>${desktop?'<button class="btn" id="bulkInsightButton" data-action="update-all-insights">🔄 Update Halaman Ini</button>':''}</div></div>
      <div class="insight-platform-support"><div><strong>Instagram</strong><span>Post, Reel, dan video. Extension memadukan selector DOM dan metadata halaman.</span></div><div><strong>TikTok</strong><span>Video dan foto/carousel. Pembacaan views, interaksi, serta komentar yang telah dimuat.</span></div><div><strong>YouTube</strong><span>Video, Shorts, dan Live. Mendukung URL watch, shorts, live, serta youtu.be.</span></div><div><strong>Facebook</strong><span>Post, video, dan Reel. Validasi identitas halaman dibuat lebih ketat.</span></div></div>
      <div class="dashboard-operations-note"><strong>Tanpa API sosial media:</strong> angka hanya dapat dibaca jika terlihat pada halaman yang sudah login. Layout platform dapat berubah; hasil selalu divalidasi sebelum disimpan dan input manual tetap tersedia.</div>
      ${desktop?'':'<div class="insight-device-note"><div>📱</div><div><strong>Perangkat mobile</strong>Data Insight dapat dilihat, difilter, diekspor, dan diisi manual. Pembacaan otomatis serta komentar memerlukan Chrome desktop dan Extension Insight Reader v1.7.0.</div></div>'}
      <div id="insightSummary">${summaryHtml({})}</div>
      <div class="card card-pad"><div class="insight-toolbar-compact"><input id="insightSearch" class="input search-small" placeholder="Cari judul Brief, akun, URL, atau platform..."><select id="insightLimit" class="select"><option value="10" ${filters.limit===10?'selected':''}>10 Brief / halaman</option><option value="25" ${filters.limit===25?'selected':''}>25 Brief / halaman</option><option value="50" ${filters.limit===50?'selected':''}>50 Brief / halaman</option></select><button class="btn" id="resetInsightFilter">Reset Filter</button><button class="btn" id="refreshInsightData">↻ Refresh Data</button></div><div class="insight-filter-block"><div class="insight-filter-label">Platform</div><div id="insightPlatformTabs" class="insight-filter-tabs"></div><div class="insight-filter-label">Status data</div><div id="insightStatusTabs" class="insight-filter-tabs"></div></div><div id="insightContent"><div class="empty"><div class="skeleton" style="height:180px"></div></div></div><div id="insightPager"></div></div>`;
  }
  function summaryHtml(s={}){
    return `<div class="insight-summary-grid"><div class="insight-summary-card"><span>Total Brief</span><strong>${Utils.num(s.briefs||0)}</strong><small>${Utils.num(s.links||0)} link publikasi</small></div><div class="insight-summary-card"><span>Terupdate</span><strong>${Utils.num(s.connected||0)}</strong><small>Data lolos validasi</small></div><div class="insight-summary-card"><span>Perlu Pemeriksaan</span><strong>${Utils.num(s.review||0)}</strong><small>Kepercayaan/validasi rendah</small></div><div class="insight-summary-card"><span>Gagal / Belum</span><strong>${Utils.num((s.errors||0)+(s.never||0))}</strong><small>${Utils.num(s.errors||0)} gagal • ${Utils.num(s.never||0)} belum</small></div><div class="insight-summary-card"><span>Total Insight</span><strong>${Utils.num(s.primary||0)}</strong><small>Reach/views/impressions agregat</small></div></div>`;
  }
  function insightCacheHash(value){
    let h=2166136261;
    const s=String(value||'');
    for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
    return (h>>>0).toString(36);
  }
  function indexCacheKey(){
    const signature=JSON.stringify([filters.search||'',filters.platform||'',filters.status||'',Number(filters.page)||1,Number(filters.limit)||10]);
    return 'insights:page:v1297:'+insightCacheHash(signature);
  }
  function buildLocalResult(){render();return result}
  function hydrateInsightIndex(){
    const cached=FastModuleCache.get(indexCacheKey(),900000);
    if(!cached||!cached.result)return false;
    result=reconcilePendingInsightResult(cached.result);
    indexState={...indexState,rows:result.rows||[],loaded:true,loadedAt:Number(cached.loadedAt)||Date.now(),error:''};
    render();
    return true
  }
  function scheduleInsightRevalidate(delay=1000){
    const run=()=>refreshIndex({silent:true,force:true});
    clearTimeout(indexState.revalidateTimer||0);
    indexState.revalidateTimer=setTimeout(()=>Utils.idle(run,500),Math.max(0,delay));
  }
  function applyInsightFilterChange(){
    const had=hydrateInsightIndex();
    if(had)scheduleInsightRevalidate(700);
    else refreshIndex({force:true});
  }
  async function fetchInsightIndex(){
    const out=await API.call('getInsightTracker',{search:filters.search||'',platform:filters.platform||'',status:filters.status||'',page:filters.page||1,limit:filters.limit||10});
    return {out,rows:out.rows||[],loadedAt:Date.now()}
  }
  function pendingInsightPayloads(){
    try{return (API.pendingInsightSnapshots?.()||[]).map(x=>x.payload).filter(x=>x?.link_id&&x?.snapshot_id)}catch{return []}
  }
  function reconcilePendingInsightResult(serverResult){
    const out=serverResult&&typeof serverResult==='object'?serverResult:{rows:[],groups:[],summary:{}};
    const pending=pendingInsightPayloads();
    if(!pending.length)return out;

    const byLink=new Map();
    pending.forEach(p=>byLink.set(String(p.link_id),p));
    let primaryDelta=0,connectedDelta=0;

    (out.rows||[]).forEach(row=>{
      const p=byLink.get(String(row.id));if(!p)return;
      const oldPrimary=primaryMetric(row.last_metrics||{}),newMetrics={...(row.last_metrics||{}),...(p.metrics||{})},newPrimary=primaryMetric(newMetrics);
      const wasConnected=!!row.last_updated_at;
      row.last_metrics=newMetrics;
      row.last_source=p.source||'screenshot_ai';
      row.last_updated_at=p.collected_at||row.last_updated_at||Utils.isoNow();
      row.last_error='';
      row.last_confidence=Number(p.confidence_score)||0;
      row.last_validation_status=p.validation_status||'review';
      row.tracker_status=row.last_confidence>=80&&row.last_validation_status!=='review'?'connected':'review';
      row._sync_pending=true;
      row._sync_error='';
      primaryDelta+=newPrimary-oldPrimary;
      if(!wasConnected)connectedDelta++;
    });

    if(out.groups?.length){
      const rowMap=new Map((out.rows||[]).map(r=>[String(r.id),r]));
      out.groups.forEach(g=>{g.links=(g.links||[]).map(x=>rowMap.get(String(x.id))||x)});
    }else out.groups=buildGroups(out.rows||[]);

    out.summary=out.summary||{};
    out.summary.primary=Math.max(0,Number(out.summary.primary||0)+primaryDelta);
    if(connectedDelta)out.summary.connected=Number(out.summary.connected||0)+connectedDelta;
    return out;
  }

  async function refreshIndex({silent=false,force=false}={}){
    if(indexState.loading){indexState.pendingRefresh=true;return}
    indexState.loading=true;loading=true;indexState.error='';const seq=++loadSeq;activeLoadSeq=seq;
    const btn=Utils.q('#refreshInsightData');if(btn){btn.disabled=true;btn.textContent='Memuat...'}
    const box=Utils.q('#insightContent');if(box&&!silent&&!result.rows?.length)box.innerHTML='<div class="empty"><div class="skeleton" style="height:180px"></div><p>Memuat halaman Insight...</p></div>';
    try{
      const fresh=await fetchInsightIndex();if(seq!==activeLoadSeq)return;
      result=reconcilePendingInsightResult(fresh.out||{rows:[],groups:[],total:0,total_links:0,page:1,total_pages:1,summary:{}});filters.page=Number(result.page)||filters.page||1;
      indexState={...indexState,rows:result.rows||[],loaded:true,loading:false,loadedAt:fresh.loadedAt,error:'',pendingRefresh:false};
      FastModuleCache.set(indexCacheKey(),{result,loadedAt:indexState.loadedAt});render()
    }catch(e){if(seq!==activeLoadSeq)return;indexState.loading=false;indexState.error=String(e.message||e);if(!result.rows?.length){const c=Utils.q('#insightContent');if(c)c.innerHTML=`<div class="empty"><strong>Gagal memuat Insight Tracker</strong><p>${Utils.esc(indexState.error)}</p></div>`}else if(!silent)Utils.toast('Refresh Insight gagal: '+indexState.error,'warning')}
    finally{if(seq===activeLoadSeq){loading=false;indexState.loading=false;const b=Utils.q('#refreshInsightData');if(b){b.disabled=false;b.textContent='↻ Refresh Data'}if(indexState.pendingRefresh){indexState.pendingRefresh=false;setTimeout(()=>refreshIndex({silent:true,force:true}),50)}}}
    return indexState
  }
  async function init(){
    const s=Utils.q('#insightSearch'),l=Utils.q('#insightLimit'),reset=Utils.q('#resetInsightFilter'),refresh=Utils.q('#refreshInsightData');
    if(s){s.value=filters.search||'';s.oninput=Utils.debounce(()=>{filters.search=s.value;filters.page=1;applyInsightFilterChange()},260)}
    if(l){l.value=String(filters.limit||10);l.onchange=()=>{filters.limit=Number(l.value)||10;filters.page=1;applyInsightFilterChange()}}
    if(reset)reset.onclick=()=>{filters={search:'',platform:'',status:'',page:1,limit:10};if(s)s.value='';if(l)l.value='10';applyInsightFilterChange()};
    if(refresh)refresh.onclick=()=>refreshIndex({force:true});
    const hadCache=hydrateInsightIndex();renderFilterTabs();
    if(InsightExtension.isDesktop())InsightExtension.ping().then(x=>{extState=x;renderExtensionStatus()}).catch(()=>{});
    if(hadCache){
      const age=Date.now()-Number(indexState.loadedAt||0);
      scheduleInsightRevalidate(age>60000?120:1200);
    }else refreshIndex({silent:false,force:true});
  }
  async function load({silent=false,force=false}={}){if(!force&&result.rows?.length){render();return result}return refreshIndex({silent,force:true})}
  function renderFilterTabs(){
    const pbox=Utils.q('#insightPlatformTabs'),sbox=Utils.q('#insightStatusTabs'),platforms=[['','Semua'],['Instagram','Instagram'],['TikTok','TikTok'],['YouTube','YouTube'],['Facebook','Facebook'],['manual','Manual lain']],statuses=[['','Semua'],['connected','Terupdate'],['review','Perlu periksa'],['error','Gagal'],['never','Belum update'],['manual','Manual saja']];
    const counts=result.summary?.platform_counts||{},countsStatus=result.summary?.status_counts||{};
    if(pbox){pbox.innerHTML=platforms.map(([v,l])=>`<button type="button" class="insight-filter-tab ${filters.platform===v?'active':''}" data-insight-platform="${Utils.esc(v)}">${l}<small>${Utils.num(v?(counts[v]||0):(result.summary?.platform_total??result.summary?.links??0))}</small></button>`).join('');pbox.querySelectorAll('[data-insight-platform]').forEach(b=>b.onclick=()=>{filters.platform=b.dataset.insightPlatform||'';filters.page=1;applyInsightFilterChange()})}
    const smap={connected:countsStatus.connected??result.summary?.connected??0,review:countsStatus.review??result.summary?.review??0,error:countsStatus.error??result.summary?.errors??0,never:countsStatus.never??result.summary?.never??0,manual:countsStatus.manual??result.summary?.manual_only??0};
    if(sbox){sbox.innerHTML=statuses.map(([v,l])=>`<button type="button" class="insight-filter-tab ${filters.status===v?'active':''}" data-insight-status="${Utils.esc(v)}">${l}<small>${Utils.num(v?(smap[v]||0):(result.summary?.status_total??result.summary?.links??0))}</small></button>`).join('');sbox.querySelectorAll('[data-insight-status]').forEach(b=>b.onclick=()=>{filters.status=b.dataset.insightStatus||'';filters.page=1;applyInsightFilterChange()})}
  }
  function render(){
    const summary=Utils.q('#insightSummary');
    if(summary)summary.innerHTML=summaryHtml(result.summary||{});
    renderFilterTabs();

    const box=Utils.q('#insightContent');
    if(!box)return;
    try{
      const rows=result.rows||[];
      const groups=(result.groups&&result.groups.length)?result.groups:buildGroups(rows);
      box.innerHTML=groups.length
        ? tableHtml(groups)+mobileGroupsHtml(groups)
        : '<div class="empty"><div class="empty-icon">📡</div><strong>Belum ada link publikasi yang sesuai.</strong><p>Tambahkan link pada Brief atau ubah filter.</p></div>';

      const pager=Utils.q('#insightPager');
      if(pager){
        const pages=Math.max(1,result.total_pages||1),nums=[];
        for(let i=Math.max(1,filters.page-2);i<=Math.min(pages,filters.page+2);i++)nums.push(`<button class="btn btn-sm ${i===filters.page?'active':''}" data-insight-page="${i}">${i}</button>`);
        pager.innerHTML=`<div class="pagination-bar"><span>${Utils.num(result.total||groups.length)} Brief • ${Utils.num(result.total_links||rows.length)} link • Halaman ${filters.page}/${pages}</span><div class="pagination-controls">${nums.join('')}</div></div>`;
        pager.querySelectorAll('[data-insight-page]').forEach(b=>b.onclick=()=>{filters.page=Number(b.dataset.insightPage)||1;applyInsightFilterChange()});
      }
    }catch(e){
      const msg=String(e?.message||e||'Render gagal');
      indexState.error=msg;
      console.error('Insight Tracker render error',e);
      box.innerHTML=`<div class="empty"><div class="empty-icon">⚠️</div><strong>Daftar Insight gagal dirender</strong><p>${Utils.esc(msg)}</p><button class="btn btn-sm btn-primary" id="retryInsightRender">Coba Lagi</button></div>`;
      const retry=Utils.q('#retryInsightRender');
      if(retry)retry.onclick=()=>refreshIndex({force:true});
    }
  }
  function cardHtml(link){
    const m=link.last_metrics||{},busy=busyLinks.has(String(link.id)),auto=canAutoUpdatePlatform(link.platform)&&InsightExtension.isDesktop();return `<article class="insight-link-card ${busy?'busy':''}"><div class="insight-link-head"><div><div class="insight-status-row"><span class="platform-chip ${platformClass(link.platform)}">${Utils.esc(link.platform)}</span>${trackerStatusBadge(link)}</div><p class="brief-platform-url" style="margin-top:8px">${Utils.esc(link.account_label||'Akun belum diisi')} • ${Utils.esc(link.url)}</p></div><div><span class="score-badge score-${Utils.esc(link.grade||'')}">${Utils.esc(link.grade||'-')}</span>${link.last_confidence!==undefined&&link.last_confidence!==''?`<span class="confidence-pill ${confidenceClass(Number(link.last_confidence)||0)}">${Math.round(Number(link.last_confidence)||0)}%</span>`:''}</div></div><div class="insight-link-body"><div class="metric-grid">${metricBoxes(m)}</div>${link.last_error?`<div class="login-note" style="margin-top:10px">${Utils.esc(link.last_error)}</div>`:''}</div><div class="insight-link-foot"><div class="cell-sub">${link.last_updated_at?'Update '+Utils.formatDateTime(link.last_updated_at):'Belum pernah diperbarui'} • ${Utils.esc(link.last_source||'-')}${link._sync_pending?' • ⏳ sinkronisasi latar':''}</div><div class="actions"><button class="btn btn-sm" data-action="open-link" data-url="${Utils.esc(link.url)}">Buka</button><button class="btn btn-sm btn-primary" data-action="screenshot-insight" data-id="${link.id}">📸 SS AI</button><button class="btn btn-sm btn-soft" data-action="manual-insight-link" data-id="${link.id}">Manual</button>${auto?`<button class="btn btn-sm btn-primary" ${busy?'disabled':''} data-action="update-insight-link" data-id="${link.id}">${busy?'<span class="insight-busy">Membaca</span>':'🔄 Insight'}</button><button class="btn btn-sm" ${busy?'disabled':''} data-action="capture-comments" data-id="${link.id}">💬 Komentar</button><button class="btn btn-sm btn-soft" data-action="view-comment-intelligence" data-id="${link.id}">✨ Analisis</button>`:'<span class="badge badge-gray">Manual saja</span>'}</div></div></article>`;
  }
  function preload(){const hadCache=indexState.loaded||hydrateInsightIndex();return refreshIndex({silent:true,force:true}).then(()=>indexState).catch(()=>hadCache?indexState:null)}
  function findLink(id){return (result.rows||[]).find(x=>String(x.id)===String(id))||(indexState.rows||[]).find(x=>String(x.id)===String(id))}
  function confidenceClass(score){return score>=85?'confidence-high':score>=60?'confidence-medium':'confidence-low'}
  function metricLabel(key){return (METRICS.find(x=>x[0]===key)||[key,key])[1]}
  function validateScanResult(link,out){
    const previous=link.last_metrics||{},metadata=out.metadata||{},evidence=out.evidence||out.raw?.evidence||{},sourceMetrics=out.metrics||{},accepted={},rejected={},warnings=[],retained={};
    const norm=v=>String(v||'').toLowerCase().replace(/^@/,'').replace(/[^a-z0-9._-]+/g,'').trim();
    const expectedPlatform=String(link.platform||''),actualPlatform=String(out.platform||'');
    const expectedId=String(link.content_id||parseContentDescriptor(link.url||'').content_id||''),actualId=String(metadata.content_id||'');
    const canonical=String(metadata.canonical_url||metadata.url||out.raw?.canonical_url||out.raw?.url||'');
    const canonicalDesc=parseContentDescriptor(canonical||link.url||'');
    let identityScore=0,hardMismatch=false;
    if(actualPlatform===expectedPlatform){identityScore+=30}else{hardMismatch=true;warnings.push(`Platform halaman (${actualPlatform||'-'}) berbeda dengan link (${expectedPlatform||'-'}).`)}
    if(expectedId){
      if(actualId&&actualId===expectedId)identityScore+=35;
      else if(actualId){hardMismatch=true;warnings.push(`ID konten berbeda: link ${expectedId}, halaman ${actualId}.`)}
      else{identityScore+=5;warnings.push('ID konten tidak berhasil diverifikasi dari halaman.')}
    }else{
      if(actualId)identityScore+=18;else identityScore+=8;
    }
    if(canonicalDesc.valid&&canonicalDesc.platform===expectedPlatform){
      if(!expectedId||!canonicalDesc.content_id||canonicalDesc.content_id===expectedId)identityScore+=10;
      else{hardMismatch=true;warnings.push('Canonical URL mengarah ke ID konten yang berbeda.')}
    }
    const expectedAccount=norm(link.account_label),actualAccount=norm(metadata.account||metadata.username);
    if(expectedAccount&&actualAccount){
      if(expectedAccount===actualAccount||expectedAccount.includes(actualAccount)||actualAccount.includes(expectedAccount))identityScore+=15;
      else warnings.push(`Akun terdeteksi (${metadata.account||metadata.username}) berbeda dengan label akun (${link.account_label}).`);
    }else if(actualAccount)identityScore+=7;
    if(out.status==='ok')identityScore+=10;else if(out.status==='partial')identityScore+=4;
    identityScore=Math.max(0,Math.min(100,identityScore));

    const perMetric={};
    for(const [key,valueRaw] of Object.entries(sourceMetrics)){
      const value=Number(valueRaw),ev=evidence[key]||{},base=Math.max(0,Math.min(100,Number(ev.confidence)||55)),stabilityRaw=ev.stability==null?70:Number(ev.stability),stability=Math.max(0,Math.min(100,Number.isFinite(stabilityRaw)?stabilityRaw:70));
      let score=Math.round(base*.55+identityScore*.25+stability*.20),reason='';
      if(!Number.isFinite(value)||value<0){rejected[key]={value:valueRaw,reason:'Nilai tidak valid'};continue}
      if(String(ev.source_type||'')==='script_global'){reason='Angka berasal dari script global halaman, bukan blok konten yang terverifikasi';score=Math.min(score,62)}
      if(Number(ev.candidate_values||0)>2&&stability<70){reason=reason||'Beberapa kandidat angka berbeda ditemukan';score=Math.min(score,58)}
      const primary=Number(sourceMetrics.views||sourceMetrics.reach||sourceMetrics.impressions||previous.views||previous.reach||previous.impressions||0);
      if(['likes','comments','shares','saves'].includes(key)&&primary>0&&value>primary*1.03){reason=`${metricLabel(key)} lebih besar dari views/reach`;score=Math.min(score,35)}
      const old=Number(previous[key]);
      if(old>0&&value<old*.80){reason=`Turun lebih dari 20% dari snapshot sebelumnya (${Utils.num(old)})`;score=Math.min(score,42)}
      else if(old>0&&value<old*.97){reason=reason||`Lebih rendah dari snapshot sebelumnya (${Utils.num(old)})`;score=Math.min(score,62)}
      if(!ev.label&&!ev.raw&&!ev.selector){reason=reason||'Bukti elemen tidak tersedia';score=Math.min(score,52)}
      if(hardMismatch)score=Math.min(score,25);
      const item={value,confidence:Math.round(score),evidence:ev,reason,stability};
      if(score<50){rejected[key]=item;warnings.push(`${metricLabel(key)} ditolak: ${reason||'kepercayaan rendah'}.`)}
      else{accepted[key]=value;perMetric[key]=item;if(reason)warnings.push(`${metricLabel(key)} perlu diperiksa: ${reason}.`)}
    }
    Object.entries(previous).forEach(([k,v])=>{if(accepted[k]===undefined&&Number.isFinite(Number(v))){retained[k]=Number(v)}});
    const fullMetrics={...retained,...accepted};
    const scores=Object.values(perMetric).map(x=>x.confidence),overall=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
    const coreMap={TikTok:['views','likes','comments'],YouTube:['views','likes'],Instagram:['likes'],Facebook:['likes','comments']};
    const core=coreMap[expectedPlatform]||[],missingCore=core.filter(k=>accepted[k]===undefined&&previous[k]===undefined);
    if(missingCore.length)warnings.push(`Metrik inti belum terbaca: ${missingCore.map(metricLabel).join(', ')}.`);
    if(Object.keys(retained).length)warnings.push(`${Object.keys(retained).length} metrik lama dipertahankan agar snapshot parsial tidak menghapus data sebelumnya.`);
    const reviewRequired=hardMismatch||overall<82||missingCore.length>0||Object.keys(rejected).length>0||Object.keys(retained).length>0||warnings.some(x=>/berbeda|script global|turun lebih|tidak berhasil diverifikasi/i.test(x));
    const blocked=hardMismatch||identityScore<45||!Object.keys(accepted).length||overall<58;
    return {accepted,rejected,warnings,per_metric:perMetric,overall,blocked,review_required:reviewRequired,metadata,identity_score:identityScore,extension_version:out.extension_version||InsightExtension.version||'',raw:{...(out.raw||{}),metrics_diagnostics:out.metrics_diagnostics||{},scan_duration_ms:out.scan_duration_ms||0},full_metrics:fullMetrics,retained_metrics:retained,fresh_metric_count:Object.keys(accepted).length,retained_metric_count:Object.keys(retained).length}
  }
  function scanResultHtml(link,validation){
    const rows=Object.entries(validation.per_metric),retained=Object.entries(validation.retained_metrics||{});
    return `<div><div class="desktop-feature-note"><strong>${Utils.esc(link.platform)}</strong> • ${Utils.esc(link.account_label||link.url)}<br>Hasil memakai pembacaan berulang. Metrik baru tidak akan menghapus metrik lama yang belum berhasil terbaca pada putaran ini.</div><div class="metadata-list"><div class="metadata-item"><span>Jenis halaman</span><strong>${Utils.esc(validation.metadata.content_type||validation.metadata.page_type||'-')}</strong></div><div class="metadata-item"><span>ID konten</span><strong>${Utils.esc(validation.metadata.content_id||link.content_id||'-')}</strong></div><div class="metadata-item"><span>Akun terdeteksi</span><strong>${Utils.esc(validation.metadata.account||validation.metadata.username||'-')}</strong></div><div class="metadata-item"><span>Identitas</span><strong>${validation.identity_score}%</strong></div><div class="metadata-item"><span>Kepercayaan metrik</span><strong>${validation.overall}%</strong></div><div class="metadata-item"><span>Metrik baru</span><strong>${Utils.num(validation.fresh_metric_count||0)}</strong></div></div><div class="validation-panel ${validation.blocked?'validation-blocked':''}"><div class="insight-audit-grid"><div class="insight-audit-head">Metrik</div><div class="insight-audit-head">Nilai</div><div class="insight-audit-head">Bukti</div><div class="insight-audit-head">Kepercayaan</div>${rows.map(([key,item])=>`<div class="insight-audit-row"><div class="insight-audit-cell"><strong>${Utils.esc(metricLabel(key))}</strong></div><div class="insight-audit-cell">${Utils.num(item.value)}${key==='completion_rate'?'%':''}</div><div class="insight-audit-cell">${Utils.esc(item.evidence.label||item.evidence.raw||item.evidence.source_type||'Tidak tersedia')}<div class="cell-sub">Stabilitas ${Math.round(Number(item.stability)||0)}%${item.evidence.source_type?' • '+Utils.esc(item.evidence.source_type):''}</div></div><div class="insight-audit-cell"><span class="confidence-pill ${confidenceClass(item.confidence)}">${item.confidence}%</span></div></div>`).join('')}</div>${retained.length?`<div class="comment-limit-note" style="margin-top:12px"><strong>Dipertahankan dari snapshot sebelumnya:</strong><br>${retained.map(([k,v])=>`${Utils.esc(metricLabel(k))}: ${Utils.num(v)}`).join(' • ')}</div>`:''}${validation.warnings.length?`<ul class="validation-warnings">${validation.warnings.map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul>`:''}${validation.blocked?'<div class="login-note"><strong>Data otomatis tidak dapat disimpan.</strong><br>Identitas atau kualitas data belum cukup aman. Gunakan Koreksi Manual atau ulangi pembacaan pada halaman yang benar.</div>':validation.review_required?'<div class="login-note"><strong>Hasil perlu pemeriksaan manusia.</strong><br>Data dapat disimpan setelah operator memeriksa angka dan bukti di atas.</div>':''}</div></div>`
  }
  function primaryMetric(metrics={}){return Number(metrics.reach)||Number(metrics.views)||Number(metrics.impressions)||0}
  function snapshotPayload(link,validation,source='extension_button',extra={}){
    const full=validation.full_metrics||{...(link.last_metrics||{}),...(validation.accepted||{})};
    return {snapshot_id:Utils.id('INS'),link_id:link.id,brief_id:link.brief_id||'',metrics:full,merge_previous:true,source,raw:{metadata:validation.metadata||{},fresh_metrics:validation.accepted||{},retained_metrics:validation.retained_metrics||{},evidence:validation.per_metric||{},validation:{warnings:validation.warnings||[],rejected:validation.rejected||{},identity_score:validation.identity_score||0,overall:validation.overall||0,review_required:!!validation.review_required},extension_raw:validation.raw||{}},confidence_score:Number(validation.overall)||0,validation_status:validation.blocked?'rejected':(validation.review_required?'review':'trusted'),metric_evidence:Object.fromEntries(Object.entries(validation.per_metric||{}).map(([k,v])=>[k,v.evidence||{}])),audit_summary:{warnings:validation.warnings||[],rejected:validation.rejected||{},identity_score:validation.identity_score||0,fresh_metrics:Object.keys(validation.accepted||{}),retained_metrics:Object.keys(validation.retained_metrics||{})},extension_version:validation.extension_version||'',collected_at:new Date().toISOString(),...extra}
  }
  function insightPrimaryFromLinks(links=[]){
    return (links||[]).reduce((sum,x)=>sum+primaryMetric(x?.last_metrics||{}),0);
  }
  function refreshOpenBriefInsight(briefId,data=null){
    const key=String(briefId||'');if(!key)return;
    const root=Utils.q('.brief-detail[data-brief-id="'+key.replace(/"/g,'\\"')+'"]');if(!root)return;
    const current=data||cachedBrief(key);if(!current)return;
    const platformBox=Utils.q('#briefPlatformInsight',root),value=Utils.q('#briefInsightValue',root),linksBox=Utils.q('#briefPublicationLinks',root);
    if(platformBox)platformBox.innerHTML=briefInsightSummaryHtml(current);
    if(linksBox){
      const b=Store.briefById?.(key);
      linksBox.innerHTML=briefLinksHtml(current,b||{});
    }
    if(value)value.textContent=Utils.num(Number(current?.aggregate?.primary)||insightPrimaryFromLinks(current?.links||[]));
  }
  function mergeSnapshotIntoBriefCache(briefId,link,snapshot=null,primary=null,{pending=false}={}){
    const key=String(briefId||link?.brief_id||'');if(!key||!link?.id)return null;
    const prev=cachedBrief(key)||{links:[],snapshots:[],aggregate:{}};
    const links=[...(prev.links||[])];
    const idx=links.findIndex(x=>String(x.id)===String(link.id));
    if(idx>=0)links[idx]={...links[idx],...link};
    else links.push({...link});
    let snapshots=[...(prev.snapshots||[])];
    if(snapshot?.id){
      const si=snapshots.findIndex(x=>String(x.id)===String(snapshot.id));
      const snap={...snapshot,_sync_pending:!!pending};
      if(si>=0)snapshots[si]={...snapshots[si],...snap};
      else snapshots.unshift(snap);
    }
    const aggregatePrimary=primary!=null?Number(primary)||0:insightPrimaryFromLinks(links);
    const merged=mergeBriefCache(key,{links,snapshots,aggregate:{...(prev.aggregate||{}),primary:aggregatePrimary,last_updated_at:link.last_updated_at||prev.aggregate?.last_updated_at||''}},!!prev._full);
    const brief=Store.briefById?.(key);
    if(brief){brief.insight_reach=aggregatePrimary;brief.updated_at=Utils.isoNow()}
    refreshOpenBriefInsight(key,merged);
    return merged;
  }
  function applySnapshotOptimistic(link,payload){
    const oldPrimary=primaryMetric(link.last_metrics||{}),newPrimary=primaryMetric(payload.metrics||{}),wasConnected=!!link.last_updated_at;
    link.last_metrics=payload.metrics||{};
    link.last_source=payload.source||'manual';
    link.last_updated_at=payload.collected_at||Utils.isoNow();
    link.last_error='';
    link.last_confidence=Number(payload.confidence_score)||0;
    link.last_validation_status=payload.validation_status||'';
    link.last_metadata=payload.raw?.metadata||{};
    link._sync_pending=true;link._sync_error='';

    result.summary=result.summary||{};
    result.summary.primary=Math.max(0,Number(result.summary.primary||0)-oldPrimary+newPrimary);
    if(!wasConnected)result.summary.connected=Number(result.summary.connected||0)+1;

    const snapshot={
      id:payload.snapshot_id,link_id:link.id,brief_id:link.brief_id,platform:link.platform,
      collected_at:link.last_updated_at,source:link.last_source,metrics:link.last_metrics,
      confidence_score:link.last_confidence,validation_status:link.last_validation_status
    };
    mergeSnapshotIntoBriefCache(link.brief_id,link,snapshot,null,{pending:true});
    Store.persistCache().catch(()=>{});
    if(location.hash==='#insights')render();
  }
  function applyServerSnapshotResult(saved,payload){
    const linkId=String(payload?.link_id||saved?.link?.id||'');
    const briefId=String(saved?.link?.brief_id||payload?.brief_id||'');
    const existing=findLink(linkId)||((result.rows||[]).find(x=>String(x.id)===linkId))||null;
    const local={...(existing||{}),...(saved?.link||{})};
    if(!local.id)local.id=linkId;
    if(!local.brief_id)local.brief_id=briefId;

    if(existing)Object.assign(existing,local,{_sync_pending:false,_sync_error:''});
    local._sync_pending=false;local._sync_error='';

    if(local.id&&local.brief_id){
      mergeSnapshotIntoBriefCache(local.brief_id,local,saved?.snapshot||null,saved?.primary,{pending:false});
      const cachedTarget=(screenshotTargetCache.rows||[]).find(x=>String(x.id)===String(local.id));
      if(cachedTarget)Object.assign(cachedTarget,local);
    }

    if(location.hash==='#insights')render();
    Store.persistCache?.().catch(()=>{});
    if(payload?.source==='screenshot_ai')Utils.toast('Snapshot Insight tersimpan • data Brief diperbarui','success');
  }
  function markSnapshotSyncError(linkId,message){
    const id=String(linkId||'');
    const link=findLink(id)||((result.rows||[]).find(x=>String(x.id)===id))||(screenshotTargetCache.rows||[]).find(x=>String(x.id)===id);
    if(link){link._sync_pending=false;link._sync_error=String(message||'Sinkronisasi gagal')}
    if(link?.brief_id){
      const cached=cachedBrief(link.brief_id);
      if(cached){
        const links=(cached.links||[]).map(x=>String(x.id)===id?{...x,_sync_pending:false,_sync_error:String(message||'Sinkronisasi gagal')}:x);
        const merged=mergeBriefCache(link.brief_id,{links},!!cached._full);
        refreshOpenBriefInsight(link.brief_id,merged);
      }
    }
    if(location.hash==='#insights')render();
  }
  function queueSnapshot(link,payload){
    if(!link?.id)throw new Error('Target publikasi tidak valid.');
    const live=findLink(link.id)||link;
    if(live!==link){
      if(!live.brief_id)live.brief_id=link.brief_id||'';
      if(!live.platform)live.platform=link.platform||'';
      if(!live.url)live.url=link.url||'';
      if(!live.account_label)live.account_label=link.account_label||'';
    }
    payload={...payload,link_id:live.id,brief_id:payload?.brief_id||live.brief_id||link.brief_id||''};
    if(!Object.keys(payload.metrics||{}).length)throw new Error('Tidak ada metrik yang dapat disimpan.');

    applySnapshotOptimistic(live,payload);

    const target=(screenshotTargetCache.rows||[]).find(x=>String(x.id)===String(live.id));
    if(target&&target!==live)Object.assign(target,live);

    // v1.29.8: saveInsightSnapshot termasuk SIMPLE_CRUD_ACTIONS.
    // Jalur: JSONP -> GZIP JSONP -> no-cors POST + verify, tanpa iframe mutation lama.
    API.simpleCrudWrite('saveInsightSnapshot',payload,{
      operation:'snapshot',route:'insights',id:payload.snapshot_id,
      silent_render:true,label:'Snapshot Insight'
    });
    return {queued:true,snapshot_id:payload.snapshot_id,link:live}
  }
  async function saveValidatedSnapshot(link,validation){return queueSnapshot(link,snapshotPayload(link,validation))}
  async function updateLink(id,silent=false){
    const key=String(id||'');if(busyLinks.has(key))return {status:'busy'};
    if(!InsightExtension.isDesktop()){if(!silent)Utils.toast('Pembacaan otomatis memerlukan Chrome desktop. Gunakan Input Manual pada perangkat ini.','warning');return {status:'desktop_required'}};
    busyLinks.add(key);render();
    try{
      const link=findLink(id)||((await API.call('getInsightTracker',{link_id:id,page:1,limit:1})).rows||[]).find(x=>String(x.id)===key);
      if(link&&!canAutoUpdatePlatform(link.platform)){if(!silent)Utils.toast('Platform '+String(link.platform||'ini')+' menggunakan input insight manual.','warning');return {status:'manual_only'}}
      if(!link){if(!silent)Utils.toast('Link tidak ditemukan','error');return {status:'missing'}}
      if(!extState.available){extState=await InsightExtension.ping();renderExtensionStatus()}
      if(!extState.available){if(!silent)Utils.toast('Pasang dan aktifkan Chrome Extension Insight Reader v1.7.0 terlebih dahulu.','error');return {status:'extension_missing'}}
      if(!extensionAtLeast(extState.version,'1.7.0')){if(!silent)Utils.toast('Extension v'+(extState.version||'-')+' sudah lama. Pasang Insight Reader v1.7.0.','error');return {status:'extension_outdated'}}
      if(!silent)Utils.modal('Update Insight',`<div class="scan-progress"><div><div class="spinner"></div><strong>Membaca ${Utils.esc(link.platform)}...</strong><p class="cell-sub">Extension membaca halaman beberapa kali, memeriksa ID/canonical URL, lalu memilih angka yang paling stabil sebelum validasi.</p></div></div>`,'','small');
      const out=await InsightExtension.scanUrl(link.url,{expected_platform:link.platform,expected_content_id:link.content_id||'',expected_account:link.account_label||'',previous_metrics:link.last_metrics||{},metric_rounds:7});
      const validation=validateScanResult(link,out);
      if(silent){
        if(validation.blocked||validation.review_required||validation.overall<82)return {status:'skipped',validation};
        await saveValidatedSnapshot(link,validation);return {status:'saved',validation}
      }
      Utils.modal('Konfirmasi Hasil Insight',scanResultHtml(link,validation),`<button class="btn" data-close-modal>Batal</button><button class="btn btn-soft" id="correctInsightManual">Koreksi Manual</button>${validation.blocked?'':`<button class="btn btn-primary" id="confirmInsightSnapshot">Simpan Snapshot</button>`}`,'wide');
      Utils.q('#correctInsightManual').onclick=()=>{Utils.closeModal();manualInput(link.id)};
      const save=Utils.q('#confirmInsightSnapshot');if(save)save.onclick=()=>{if(!confirm(validation.review_required?'Hasil masih memiliki catatan validasi. Simpan setelah Anda memeriksa angkanya?':'Simpan hasil insight yang sudah divalidasi?'))return;saveValidatedSnapshot(link,validation);Utils.closeModal();Utils.toast(validation.review_required?'Snapshot disimpan dengan status Perlu Pemeriksaan':'Snapshot tampil instan • sinkronisasi Spreadsheet berjalan di latar',validation.review_required?'warning':'success')};
      return {status:validation.blocked?'blocked':'review',validation}
    }catch(e){
      Utils.closeModal();const message=String(e.message||e).replace(/^LOGIN_REQUIRED\|/,'');if(!silent)Utils.toast(message,'error');
      const link=findLink(id);if(link)API.backgroundWrite('saveInsightSnapshot',{snapshot_id:Utils.id('INSERR'),link_id:link.id,metrics:{},source:'extension_error',error:message,collected_at:new Date().toISOString(),validation_status:'error',extension_version:InsightExtension.version||''},{route:'insights',operation:'snapshot',label:'Log Error Insight'});
      return {status:'error',error:message}
    }finally{busyLinks.delete(key);render()}
  }
  function commentAnalysisHtml(data={}){
    const capture=data.latest_capture||null,analysis=data.latest_analysis||null,comments=Array.isArray(capture?.comments_json)?capture.comments_json:[],sent=analysis?.sentiment_summary||{},intent=analysis?.intent_summary||{},topics=Array.isArray(analysis?.topics)?analysis.topics:[],recommendations=Array.isArray(analysis?.recommendations)?analysis.recommendations:[],limitations=Array.isArray(analysis?.limitations)?analysis.limitations:[];
    const total=Number(capture?.total_captured)||comments.length||0;
    return `<div><div class="desktop-feature-note"><strong>${Utils.esc(data.link?.platform||'-')}</strong> • ${Utils.esc(data.link?.account_label||data.link?.url||'')}<br>Komentar berasal dari elemen yang sudah terlihat di halaman. Hasil tidak mewakili seluruh masyarakat.</div>${capture?`<div class="comment-intelligence-grid" style="margin-top:14px"><div class="comment-intelligence-card"><span>Ditangkap</span><strong>${Utils.num(total)}</strong></div><div class="comment-intelligence-card"><span>Perlu Dijawab</span><strong>${Utils.num(analysis?.needs_response_count||0)}</strong></div><div class="comment-intelligence-card"><span>Potensi Aduan</span><strong>${Utils.num(analysis?.potential_complaint_count||0)}</strong></div><div class="comment-intelligence-card"><span>Cakupan</span><strong>${capture.coverage_known?'Diketahui':'Terbatas'}</strong></div></div><div class="metadata-list" style="margin-top:12px"><div class="metadata-item"><span>Positif</span><strong>${Utils.num(sent.positif||0)}</strong></div><div class="metadata-item"><span>Netral</span><strong>${Utils.num(sent.netral||0)}</strong></div><div class="metadata-item"><span>Negatif</span><strong>${Utils.num(sent.negatif||0)}</strong></div><div class="metadata-item"><span>Campuran/Tidak pasti</span><strong>${Utils.num(sent.campuran_tidak_pasti||0)}</strong></div></div>`:'<div class="empty"><strong>Belum ada komentar yang diambil.</strong><p>Klik Ambil Komentar pada tabel Insight Tracker.</p></div>'}${analysis?`<div class="grid grid-2" style="margin-top:14px"><div class="card card-pad"><div class="section-title"><h3>Ringkasan Gemini</h3><p>${Utils.esc(analysis.model||'')}</p></div><p class="brief-detail-copy">${Utils.esc(analysis.summary||'Belum ada ringkasan.')}</p><div class="comment-topic-list">${topics.map(t=>`<div class="comment-topic-row"><div><strong>${Utils.esc(t.topic||'Topik')}</strong><p>${Utils.esc(t.recommended_action||'')}</p></div><span class="badge badge-blue">${Utils.num(t.count||0)} • ${Utils.esc(t.sentiment_dominant||'-')}</span></div>`).join('')||'<p class="cell-sub">Belum ada topik.</p>'}</div></div><div class="card card-pad"><div class="section-title"><h3>Rekomendasi</h3><p>Masih memerlukan keputusan operator.</p></div><ol class="brief-detail-copy">${recommendations.map(x=>`<li>${Utils.esc(x)}</li>`).join('')||'<li>Belum ada rekomendasi.</li>'}</ol><div class="comment-limit-note" style="margin-top:12px"><strong>Keterbatasan</strong><br>${limitations.map(Utils.esc).join('<br>')||'Komentar yang diambil hanya yang terlihat pada halaman; urutan dan cakupan dapat dipengaruhi platform.'}</div></div></div><div class="card card-pad" style="margin-top:14px"><div class="section-title"><h3>Maksud Komentar</h3><p>Jumlah berdasarkan komentar sampel.</p></div><div class="pillars" style="margin-top:12px">${Object.entries(intent).map(([k,v])=>`<span class="badge badge-gray">${Utils.esc(k.replaceAll('_',' '))}: ${Utils.num(v)}</span>`).join('')}</div></div>`:capture?'<div class="comment-limit-note" style="margin-top:14px">Komentar sudah tersimpan tetapi belum dianalisis Gemini.</div>':''}${comments.length?`<details class="brief-history" style="margin-top:14px"><summary>Lihat sampel komentar (${Math.min(comments.length,30)})</summary><div class="brief-history-list comment-sample-list">${comments.slice(0,30).map(c=>`<div class="comment-sample">${Utils.esc(c.comment_text||'')}</div>`).join('')}</div></details>`:''}</div>`
  }
  function extensionAtLeast(version,required){const a=String(version||'0').split('.').map(Number),b=String(required||'0').split('.').map(Number);for(let i=0;i<3;i++){const x=a[i]||0,y=b[i]||0;if(x>y)return true;if(x<y)return false}return true}
  function normalizePastedComments(raw){const seen=new Set(),rows=[];String(raw||'').split(/\r?\n+/).map(x=>x.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, '').trim()).filter(Boolean).forEach((line,index)=>{const key=line.toLowerCase().replace(/\s+/g,' ');if(key.length<2||seen.has(key))return;seen.add(key);rows.push({comment_text:line,author:'Manual',like_count:0,source_selector:'manual_paste',manual_index:index+1})});return rows.slice(0,250)}
  async function persistCommentCapture(link,comments,meta={}){if(!Array.isArray(comments)||!comments.length)throw new Error('Tidak ada komentar yang dapat disimpan.');if(!confirm(`Simpan ${comments.length} komentar untuk dianalisis?`))return null;const captureId=Utils.id('COM');return API.call('saveCommentCapture',{capture_id:captureId,link_id:link.id,comments,captured_at:new Date().toISOString(),capture_method:meta.capture_method||'chrome_extension_controlled_dom',coverage_known:meta.coverage_known===true,sorting_method:meta.sorting_method||'visible_dom_controlled_scroll'},{skipQueue:true})}
  function manualCommentPaste(id,knownLink=null){const open=async()=>{const link=knownLink||findLink(id)||((await API.call('getInsightTracker',{link_id:id,page:1,limit:1})).rows||[])[0];if(!link){Utils.toast('Link Insight tidak ditemukan.','error');return}Utils.modal('Tempel Komentar Manual',`<div class="desktop-feature-note"><strong>${Utils.esc(link.platform||'-')}</strong> • ${Utils.esc(link.account_label||link.url||'')}<br>Tempel satu komentar per baris. Gunakan cara ini bila struktur halaman platform sedang berubah atau komentar belum berhasil dimuat extension.</div><div class="form-group" style="margin-top:14px"><label>Komentar</label><textarea class="textarea" id="manualCommentText" style="min-height:300px" placeholder="Komentar pertama\nKomentar kedua\nKomentar berikutnya"></textarea><div class="file-note">Maksimal 250 komentar. Data sensitif tetap disamarkan saat disimpan oleh Apps Script.</div></div>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveManualComments">Simpan Komentar</button>`,'wide');const btn=Utils.q('#saveManualComments');if(btn)btn.onclick=async()=>{const rows=normalizePastedComments(Utils.q('#manualCommentText')?.value||'');if(!rows.length){Utils.toast('Belum ada komentar valid.','error');return}btn.disabled=true;try{const saved=await persistCommentCapture(link,rows,{capture_method:'manual_paste',sorting_method:'manual_order'});if(!saved){btn.disabled=false;return}Utils.closeModal();Utils.toast(`${saved.capture?.total_captured||rows.length} komentar manual tersimpan`,'success');await viewCommentIntelligence(link.id)}catch(e){btn.disabled=false;Utils.toast(e.message,'error')}}};open().catch(e=>Utils.toast(e.message,'error'))}
  function showCommentCaptureHelp(link,out={}){const prep=Array.isArray(out.preparation)?out.preparation:[],last=prep[prep.length-1]||{},counts=last.selector_counts||out.diagnostics?.comment_nodes||{},clicks=(prep.flatMap(x=>Array.isArray(x.clicked)?x.clicked:[])).slice(0,8);Utils.modal('Komentar Belum Terbaca',`<div class="login-note"><strong>${Utils.esc(out.message||'Bagian komentar belum berhasil dibaca.')}</strong></div><div class="insight-diagnostic-list" style="margin-top:12px"><div class="insight-diagnostic-item"><span>Platform</span><strong>${Utils.esc(link.platform||'-')}</strong></div><div class="insight-diagnostic-item"><span>Extension</span><strong>v${Utils.esc(out.extension_version||extState.version||'-')}</strong></div><div class="insight-diagnostic-item"><span>Percobaan</span><strong>${Utils.num(out.scan_attempt||prep.length||0)}</strong></div><div class="insight-diagnostic-item"><span>Elemen komentar</span><strong>${Utils.esc(Object.entries(counts).filter(([,v])=>Number(v)>0).map(([k,v])=>`${k}: ${v}`).join(', ')||'Belum ditemukan')}</strong></div><div class="insight-diagnostic-item"><span>Tindakan otomatis</span><strong>${Utils.esc(clicks.join(' • ')||'Tidak ada tombol yang dapat diklik')}</strong></div></div><div class="comment-limit-note" style="margin-top:12px">Tab konten tetap dibiarkan terbuka bila extension membukanya. Pastikan akun sudah login, tampilkan panel komentar, lalu pilih <strong>Coba Lagi</strong>. Sebagai cadangan, komentar dapat ditempel manual.</div>`,`<button class="btn" data-close-modal>Tutup</button><button class="btn" id="openCommentPage">Buka Halaman</button><button class="btn btn-soft" id="pasteCommentsFallback">Tempel Manual</button><button class="btn btn-primary" id="retryCommentGrab">Coba Lagi</button>`,'wide');const openBtn=Utils.q('#openCommentPage'),pasteBtn=Utils.q('#pasteCommentsFallback'),retryBtn=Utils.q('#retryCommentGrab');if(openBtn)openBtn.onclick=()=>window.open(link.url,'_blank','noopener');if(pasteBtn)pasteBtn.onclick=()=>{Utils.closeModal();manualCommentPaste(link.id,link)};if(retryBtn)retryBtn.onclick=()=>{Utils.closeModal();captureComments(link.id)}}
  async function captureComments(id){
    if(busyLinks.has(String(id))){Utils.toast('Pengambilan komentar sedang berjalan.','warning');return}
    const link=findLink(id)||((await API.call('getInsightTracker',{link_id:id,page:1,limit:1})).rows||[])[0];if(!link){Utils.toast('Link Insight tidak ditemukan.','error');return}
    if(!canAutoUpdatePlatform(link.platform)){Utils.toast('Pengambilan komentar otomatis belum tersedia untuk '+String(link.platform||'platform ini')+'.','warning');manualCommentPaste(id,link);return}
    if(!extState.available){extState=await InsightExtension.ping();renderExtensionStatus()}
    if(!extState.available||!extensionAtLeast(extState.version,'1.7.0')){Utils.toast('Pasang Insight Reader v1.7.0 terlebih dahulu.','error');return}
    busyLinks.add(String(id));
    try{
      Utils.modal('Ambil Komentar',`<div class="scan-progress"><div><div class="spinner"></div><strong>Menyiapkan komentar ${Utils.esc(link.platform)}...</strong><p class="cell-sub">Extension membuka panel komentar, mengklik “lihat komentar/balasan”, dan melakukan scroll terkendali. Proses dapat memerlukan beberapa detik.</p></div></div>`,'','small');
      const out=await InsightExtension.scanComments(link.url,{max_comments:250,scroll_rounds:10,expected_platform:link.platform,expected_content_id:link.content_id||''});
      if(!Array.isArray(out.comments)||!out.comments.length){Utils.closeModal();showCommentCaptureHelp(link,out);return}
      const saved=await persistCommentCapture(link,out.comments,{capture_method:out.capture_method||'chrome_extension_controlled_dom',coverage_known:out.coverage_known===true,sorting_method:out.sorting_method||'visible_dom_controlled_scroll'});
      if(!saved){Utils.closeModal();return}
      Utils.closeModal();Utils.toast(`${saved.capture?.total_captured||out.comments.length} komentar tersimpan`,'success');await viewCommentIntelligence(link.id)
    }catch(e){Utils.closeModal();showCommentCaptureHelp(link,{message:e.message||String(e),extension_version:extState.version})}finally{busyLinks.delete(String(id))}
  }
  async function analyzeCommentCapture(captureId,linkId){
    try{Utils.modal('Analisis Komentar',`<div class="scan-progress"><div><div class="spinner"></div><strong>Gemini menganalisis komentar...</strong><p class="cell-sub">Sentimen, maksud, topik, kebutuhan jawaban, potensi aduan, dan keterbatasan sedang disusun.</p></div></div>`,'','small');await API.call('analyzeCommentCapture',{capture_id:captureId},{skipQueue:true});Utils.closeModal();Utils.toast('Analisis komentar selesai','success');await viewCommentIntelligence(linkId)}catch(e){Utils.closeModal();Utils.toast(e.message,'error')}
  }
  async function viewCommentIntelligence(id){
    try{const data=await API.call('getCommentIntelligence',{link_id:id});const capture=data.latest_capture||null,analysis=data.latest_analysis||null;Utils.modal('Comment Intelligence',commentAnalysisHtml(data),`<button class="btn" data-close-modal>Tutup</button>${capture?`<button class="btn btn-primary" id="analyzeLatestComments">${analysis?'Analisis Ulang':'Analisis dengan Gemini'}</button>`:''}`,'wide');const btn=Utils.q('#analyzeLatestComments');if(btn)btn.onclick=()=>analyzeCommentCapture(capture.id,id)}catch(e){Utils.toast(e.message,'error')}
  }
  async function updateAll(){
    if(bulkUpdating)return;if(!InsightExtension.isDesktop()){Utils.toast('Update otomatis hanya tersedia di Chrome desktop.','warning');return}if(!extState.available){extState=await InsightExtension.ping();renderExtensionStatus()}if(!extState.available){Utils.toast('Chrome Extension Insight Reader v1.7.0 belum aktif.','error');return}const rows=(result.rows||[]).filter(x=>canAutoUpdatePlatform(x.platform));const manual=(result.rows||[]).length-rows.length;if(!rows.length){Utils.toast('Tidak ada link Instagram, TikTok, YouTube, atau Facebook pada halaman ini.','warning');return}if(!confirm(`Perbarui ${rows.length} link otomatis pada halaman ini?${manual?` ${manual} link manual akan dilewati.`:''} Hanya hasil dengan kepercayaan minimal 82% dan tanpa catatan validasi yang disimpan otomatis.`))return;bulkUpdating=true;const btn=Utils.q('#bulkInsightButton');if(btn){btn.disabled=true;btn.innerHTML='<span class="insight-busy">Memproses</span>'}let saved=0,skipped=0,failed=0;try{for(let i=0;i<rows.length;i++){Utils.toast(`Update ${i+1}/${rows.length}: ${rows[i].platform}`);const r=await updateLink(rows[i].id,true);if(r?.status==='saved')saved++;else if(['skipped','manual_only'].includes(r?.status))skipped++;else failed++;await new Promise(resolve=>setTimeout(resolve,350))}Utils.toast(`Selesai: ${saved} tersimpan, ${skipped} perlu pemeriksaan/dilewati, ${failed} gagal`,saved?'success':'')}finally{bulkUpdating=false;if(btn){btn.disabled=false;btn.textContent='🔄 Update Halaman Ini'}await load({force:true})}
  }
  async function testExtension(){
    if(!InsightExtension.isDesktop()){Utils.toast('Tes Extension hanya tersedia pada Chrome desktop.','warning');return}Utils.modal('Tes Extension','<div class="scan-progress"><div><div class="spinner"></div><strong>Memeriksa Insight Reader...</strong><p class="cell-sub">Tes tidak menyimpan data.</p></div></div>','','small');try{extState=await InsightExtension.ping();renderExtensionStatus();if(!extState.available)throw new Error('Extension belum terpasang atau tidak aktif.');const link=(result.rows||[]).find(x=>canAutoUpdatePlatform(x.platform));let detail={status:'ping_ok',version:extState.version,platform:'-',url:'-',metrics:{},diagnostics:{}};if(link)detail=await InsightExtension.diagnostic(link.url,{expected_platform:link.platform,expected_content_id:link.content_id||''});const metrics=detail.metrics||{};Utils.modal('Hasil Tes Extension',`<div class="desktop-feature-note"><strong>Insight Reader v${Utils.esc(extState.version||'-')} aktif.</strong><br>Tes ini tidak menyimpan snapshot.</div><div class="insight-diagnostic-list"><div class="insight-diagnostic-item"><span>Status</span><strong>${Utils.esc(detail.status||'ok')}</strong></div><div class="insight-diagnostic-item"><span>Platform</span><strong>${Utils.esc(detail.platform||link?.platform||'-')}</strong></div><div class="insight-diagnostic-item"><span>URL diuji</span><strong>${Utils.esc(detail.url||link?.url||'Belum ada link yang dapat diuji')}</strong></div><div class="insight-diagnostic-item"><span>Metrik ditemukan</span><strong>${Utils.esc(Object.keys(metrics).join(', ')||'Belum ada')}</strong></div><div class="insight-diagnostic-item"><span>Catatan</span><strong>${Utils.esc(detail.message||detail.diagnostics?.message||'Bridge, permission, dan background worker merespons.')}</strong></div></div>`,`<button class="btn btn-primary" data-close-modal>Tutup</button>`,'small')}catch(e){Utils.modal('Tes Extension Gagal',`<div class="login-note">${Utils.esc(e.message||e)}</div>`,`<button class="btn" data-close-modal>Tutup</button>`,'small')}
  }
  let screenshotTargetCache={rows:[],at:0};
  async function screenshotTargetLinks(force=false){
    if(!force&&screenshotTargetCache.rows.length&&Date.now()-screenshotTargetCache.at<120000)return screenshotTargetCache.rows;
    try{
      const r=await API.call('getInsightScreenshotTargets',{}, {skipQueue:true,fastFail:true,jsonpTimeoutMs:7000});
      const rows=Array.isArray(r?.rows)?r.rows:[];
      screenshotTargetCache={rows,at:Date.now()};
      return rows;
    }catch(_){
      const fallback=[...(result.rows||[])];
      screenshotTargetCache={rows:fallback,at:Date.now()};
      return fallback;
    }
  }
  function chooseAiTarget(analysis,links,preferredId=''){
    if(preferredId){const p=links.find(x=>String(x.id)===String(preferredId));if(p)return p}
    const publicUrl=String(analysis.public_content_url||''),desc=parseContentDescriptor(publicUrl),cid=desc.content_id;
    let target=publicUrl?links.find(x=>String(x.url||'').replace(/\/$/,'')===publicUrl.replace(/\/$/,'')):null;
    if(!target&&cid)target=links.find(x=>String(x.content_id||parseContentDescriptor(x.url||'').content_id)===String(cid));
    if(!target&&analysis.platform){const candidates=links.filter(x=>String(x.platform)===String(analysis.platform));if(analysis.account_label){const a=String(analysis.account_label).toLowerCase();target=candidates.find(x=>{const b=String(x.account_label||'').toLowerCase();return b&&(b.includes(a)||a.includes(b))})}if(!target&&candidates.length===1)target=candidates[0]}
    return target||null;
  }
  async function screenshotInput(id=''){
    let links=await screenshotTargetLinks(),preferred=id?links.find(x=>String(x.id)===String(id)):null;
    if(id&&!preferred){try{const r=await API.call('getInsightTracker',{link_id:id,page:1,limit:1});preferred=(r.rows||[])[0];if(preferred)links=[preferred,...links.filter(x=>String(x.id)!==String(preferred.id))]}catch(_){}}
    const opts=links.map(x=>`<option value="${Utils.esc(x.id)}" ${preferred&&String(preferred.id)===String(x.id)?'selected':''}>${Utils.esc(x.platform)} • ${Utils.esc(x.brief_title||x.brief_id||'-')} • ${Utils.esc(x.account_label||x.url||'-')}</option>`).join('');
    Utils.modal('📸 Input Insight dari Screenshot AI',`<form id="screenshotInsightForm"><div class="form-grid"><div class="form-group full"><label>Target Publikasi</label><select class="select" name="link_id" id="screenshotInsightTarget"><option value="">AI pilih otomatis setelah screenshot dibaca</option>${opts}</select><div class="file-note">Jika dibuka dari tombol SS AI pada satu konten, target sudah dipilih otomatis.</div></div><div class="form-group full">${screenshotBoxHtml('trackerInsightAi')}</div><div class="form-group full"><div id="trackerInsightDetected" class="desktop-feature-note">Setelah AI selesai, platform dan angka masuk otomatis ke form di bawah.</div></div><div class="manual-insight-grid">${METRICS.map(([k,l])=>`<div class="form-group"><label>${l}</label><input class="input" type="number" step="any" name="${k}" placeholder="Tidak terbaca"></div>`).join('')}</div></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveScreenshotInsight" disabled>Simpan Snapshot AI</button>`,'wide');
    const f=Utils.q('#screenshotInsightForm'),save=Utils.q('#saveScreenshotInsight'),target=Utils.q('#screenshotInsightTarget'),detected=Utils.q('#trackerInsightDetected');let lastAnalysis=null;
    bindScreenshotBox(f,'trackerInsightAi',async analysis=>{
      lastAnalysis=analysis;METRICS.forEach(([k])=>{if(f.elements[k])f.elements[k].value=analysis.metrics?.[k]??''});
      const auto=chooseAiTarget(analysis,links,target.value);if(auto)target.value=auto.id;
      const warnings=Array.isArray(analysis.warnings)?analysis.warnings:[];
      detected.innerHTML=`<strong>${Utils.esc(analysis.platform||'Platform tidak diketahui')}</strong> • ${Utils.esc(analysis.screenshot_type||'screenshot')} • Confidence ${Math.round(Number(analysis.confidence)||0)}%${analysis.model_fallback?' • model cadangan':''}<br>${Utils.esc(analysis.summary||'')}${warnings.length?`<br><span style="color:#b45309">⚠ ${Utils.esc(warnings.join(' • '))}</span>`:''}${auto?`<br>Target otomatis: ${Utils.esc(auto.brief_title||auto.brief_id||'')} • ${Utils.esc(auto.account_label||auto.url||'')}`:'<br><strong>Pilih Target Publikasi sebelum menyimpan.</strong>'}`;
      save.disabled=!target.value||!Object.keys(analysis.metrics||{}).length;
      save.textContent=save.disabled?'Tidak ada data untuk disimpan':'Simpan ke Insight Tracker';
    },{context:'tracker'});
    target.onchange=()=>{if(lastAnalysis){save.disabled=!target.value||!Object.keys(lastAnalysis.metrics||{}).length;save.textContent=save.disabled?'Tidak ada data untuk disimpan':'Simpan ke Insight Tracker'}};
    save.onclick=()=>{
      if(!lastAnalysis||!target.value)return;
      const link=links.find(x=>String(x.id)===String(target.value));if(!link){Utils.toast('Target publikasi tidak ditemukan.','error');return}
      const d=Utils.formData(f),metrics={};METRICS.forEach(([k])=>{if(d[k]!==''&&d[k]!==undefined)metrics[k]=Number(d[k])});
      const confidence=Math.max(0,Math.min(100,Number(lastAnalysis.confidence)||0)),validation={accepted:metrics,metadata:{content_id:link.content_id||'',content_type:lastAnalysis.content_type||link.content_type||'',account:lastAnalysis.account_label||link.account_label||'',screenshot_type:lastAnalysis.screenshot_type||'',visible_url:lastAnalysis.visible_url||''},per_metric:Object.fromEntries(Object.keys(metrics).map(k=>[k,{evidence:{label:'AI screenshot',confidence}}])),warnings:lastAnalysis.warnings||[],rejected:{},identity_score:confidence,overall:confidence,blocked:false,review_required:confidence<80,extension_version:'screenshot-ai',raw:{screenshot_ai:lastAnalysis}};
      const payload=snapshotPayload(link,validation,'screenshot_ai',{validation_status:confidence>=80?'trusted':'review',audit_summary:{note:lastAnalysis.summary||'',warnings:lastAnalysis.warnings||[],source:'AI Screenshot'},extension_version:'screenshot-ai'});
      try{
        queueSnapshot(link,payload);
        Utils.closeModal();
        Utils.toast('Snapshot masuk ke Brief • menyimpan ke server…','success');
      }catch(e){Utils.toast(e.message,'error')}
    };
  }
  async function manualInput(id){let link=findLink(id);if(!link){try{const fetched=await API.call('getInsightTracker',{link_id:id,page:1,limit:1});link=(fetched.rows||[])[0]}catch(e){Utils.toast(e.message,'error');return}}if(!link){Utils.toast('Link insight tidak ditemukan.','error');return}const m=link.last_metrics||{};Utils.modal('Input Insight Manual',`<form id="manualInsightForm"><div class="desktop-feature-note" style="margin-bottom:14px"><strong>${Utils.esc(link.platform)}</strong> • ${Utils.esc(link.account_label||link.url)}<br>Isi hanya data yang tersedia pada dashboard platform. Kolom kosong disimpan sebagai “tidak tersedia”, bukan nol.</div><div class="manual-insight-grid">${METRICS.map(([k,l])=>`<div class="form-group"><label>${l}</label><input class="input" type="number" min="0" step="any" name="${k}" value="${m[k]??''}" placeholder="Tidak tersedia"></div>`).join('')}</div><div class="form-group" style="margin-top:12px"><label>Link bukti / screenshot (opsional)</label><input class="input" type="url" name="evidence_url" placeholder="Link Google Drive screenshot insight"></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveManualInsight">Simpan Snapshot</button>`,'wide');Utils.q('#saveManualInsight').onclick=async()=>{const f=Utils.q('#manualInsightForm'),d=Utils.formData(f),metrics={};METRICS.forEach(([k])=>{if(d[k]!==''&&d[k]!==undefined)metrics[k]=Number(d[k])});if(!confirm('Simpan snapshot insight manual?'))return;const validation={accepted:metrics,metadata:{content_id:link.content_id||'',content_type:link.content_type||'',account:link.account_label||''},per_metric:Object.fromEntries(Object.keys(metrics).map(k=>[k,{evidence:{label:'Input pengguna'},confidence:100}])),warnings:[],rejected:{},identity_score:100,overall:100,blocked:false,extension_version:'manual',raw:{}};const payload=snapshotPayload(link,validation,'manual',{evidence_url:d.evidence_url||'',validation_status:'manual_verified',metric_evidence:{manual:{label:'Input pengguna',confidence:100}},audit_summary:{note:'Dimasukkan dan dikonfirmasi manual'}});queueSnapshot(link,payload);Utils.closeModal();Utils.toast('Insight manual tampil instan • sinkronisasi berjalan di latar','success')}}
  async function exportAudit(){try{Utils.toast('Menyiapkan audit insight...');const data=await API.call('getInsightAuditExport',{search:filters.search,platform:filters.platform,status:filters.status,limit:2000});const rows=data.rows||[];Utils.exportXls(`Audit_Insight_${Utils.today()}.xls`,{Audit:[["Brief","Platform","Akun","URL","Jenis","Content ID","Status Tracker","Views","Reach","Impressions","Likes","Comments","Shares","Saves","ER (%)","Growth","Kepercayaan (%)","Validasi","Sumber","Update Terakhir"],...rows.map(x=>[x.brief_title||'',x.platform||'',x.account_label||'',x.url||'',x.content_type||'',x.content_id||'',x.tracker_status||'',Number(x.last_metrics?.views)||0,Number(x.last_metrics?.reach)||0,Number(x.last_metrics?.impressions)||0,Number(x.last_metrics?.likes)||0,Number(x.last_metrics?.comments)||0,Number(x.last_metrics?.shares)||0,Number(x.last_metrics?.saves)||0,Number(x.engagement_rate)||0,Number(x.growth_primary)||0,Number(x.last_confidence)||0,x.last_validation_status||'',x.last_source||'',x.last_updated_at||''])]});Utils.toast('Audit insight berhasil diekspor','success')}catch(e){Utils.toast(e.message,'error')}
  }
  function settingsHtml(){const s=settings(),t=s.targets||defaultSettings().targets,w=s.scoring?.weights||defaultSettings().scoring.weights,g=s.scoring?.grades||defaultSettings().scoring.grades,b=s.scoring?.benchmarks||defaultSettings().scoring.benchmarks;const targetGroup=(name,label,obj)=>`<div class="settings-insight-section"><h4>${label}</h4><div class="form-group"><label>Realistis</label><input class="input" type="number" name="target_${name}_realistis" value="${Number(obj?.realistis)||0}"></div><div class="form-group"><label>Optimis</label><input class="input" type="number" name="target_${name}_optimis" value="${Number(obj?.optimis)||0}"></div><div class="form-group"><label>Ambisius</label><input class="input" type="number" name="target_${name}_ambisius" value="${Number(obj?.ambisius)||0}"></div></div>`;return `<div class="card card-pad" style="margin-top:18px"><div class="section-title"><h3>Target & Penilaian Insight</h3><p>Target otomatis mengisi form Brief. Bobot dipakai untuk nilai A–E per platform.</p></div><form id="insightSettingsForm" style="margin-top:16px"><h4>Target Default</h4><div class="settings-insight-grid">${targetGroup('global','Semua Konten',t.global)}${targetGroup('video','Video',t.categories?.Video)}${targetGroup('carousel','Carousel',t.categories?.Carousel)}${targetGroup('single','Single Post',t.categories?.['Single Post'])}${targetGroup('live','Live',t.categories?.Live)}</div><h4 style="margin-top:20px">Bobot Penilaian (%)</h4><div class="settings-insight-grid"><div class="form-group"><label>Pencapaian Target</label><input class="input" type="number" name="weight_target" value="${w.target}"></div><div class="form-group"><label>Engagement Rate</label><input class="input" type="number" name="weight_engagement" value="${w.engagement}"></div><div class="form-group"><label>Share Rate</label><input class="input" type="number" name="weight_share" value="${w.share}"></div><div class="form-group"><label>Save Rate</label><input class="input" type="number" name="weight_save" value="${w.save}"></div><div class="form-group"><label>Completion Rate</label><input class="input" type="number" name="weight_completion" value="${w.completion}"></div></div><h4 style="margin-top:20px">Batas Nilai</h4><div class="settings-insight-grid"><div class="form-group"><label>A minimal</label><input class="input" type="number" name="grade_A" value="${g.A}"></div><div class="form-group"><label>B minimal</label><input class="input" type="number" name="grade_B" value="${g.B}"></div><div class="form-group"><label>C minimal</label><input class="input" type="number" name="grade_C" value="${g.C}"></div><div class="form-group"><label>D minimal</label><input class="input" type="number" name="grade_D" value="${g.D}"></div><div class="form-group"><label>Update otomatis</label><input class="input" value="Dinonaktifkan pada Mode Cepat" disabled><input type="hidden" name="auto_update_hours" value="0"></div></div><div class="actions" style="margin-top:16px"><button class="btn btn-primary" type="submit">Simpan Target & Penilaian</button></div></form></div>`}
  function bindSettings(){const f=Utils.q('#insightSettingsForm');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const d=Utils.formData(f),n=k=>Number(d[k])||0,obj={targets:{global:{realistis:n('target_global_realistis'),optimis:n('target_global_optimis'),ambisius:n('target_global_ambisius')},categories:{Video:{realistis:n('target_video_realistis'),optimis:n('target_video_optimis'),ambisius:n('target_video_ambisius')},Carousel:{realistis:n('target_carousel_realistis'),optimis:n('target_carousel_optimis'),ambisius:n('target_carousel_ambisius')},'Single Post':{realistis:n('target_single_realistis'),optimis:n('target_single_optimis'),ambisius:n('target_single_ambisius')},Live:{realistis:n('target_live_realistis'),optimis:n('target_live_optimis'),ambisius:n('target_live_ambisius')}}},scoring:{weights:{target:n('weight_target'),engagement:n('weight_engagement'),share:n('weight_share'),save:n('weight_save'),completion:n('weight_completion')},grades:{A:n('grade_A'),B:n('grade_B'),C:n('grade_C'),D:n('grade_D')},benchmarks:settings().scoring?.benchmarks||defaultSettings().scoring.benchmarks},auto_update_hours:n('auto_update_hours')};const total=Object.values(obj.scoring.weights).reduce((a,b)=>a+b,0);if(total!==100&&!confirm(`Total bobot ${total}%, bukan 100%. Tetap simpan?`))return;const btn=f.querySelector('button[type="submit"]');if(btn.disabled)return;btn.disabled=true;Store.systemSettings=Store.systemSettings||{};Store.systemSettings.insight_tracker=obj;Store.persistCache?.().catch(()=>{});Utils.toast('Pengaturan Insight diterapkan • sinkronisasi latar','success');API.simpleCrudWrite('saveSystemSettings',{key:'insight_tracker',settings:obj},{operation:'save',route:'settings',id:'insight_tracker',label:'Pengaturan Insight'});setTimeout(()=>{btn.disabled=false},300)}}
  return {defaultSettings,settings,detectPlatform,defaultTargetsForBrief,targetValue,applyDefaultTargets,publicationRowHtml,publicationBuilderHtml,bindPublicationBuilder,validatePublicationLinks,collectPublicationLinks,getLinks,getBriefInsight,peekBriefInsight,peekBriefLinks,prefetchBrief,cacheBriefLinks,invalidateBrief,briefInsightSummaryHtml,briefLinksHtml,briefScreenshotBoxHtml,bindBriefScreenshotAi,page,init,load,preload,updateLink,updateAll,testExtension,screenshotInput,manualInput,captureComments,manualCommentPaste,viewCommentIntelligence,exportAudit,settingsHtml,bindSettings,applyServerSnapshotResult,markSnapshotSyncError,isDesktop:InsightExtension.isDesktop};
})();


/* ================================================================
   WADUL AI STUDIO v1.15.0 — LAZY / READ-FIRST
================================================================ */
const AIStudio = (() => {
  const CHAT_KEY='mwg_ai_studio_chat_v1150_';
  const MODES=[['chat','💬','Chat Manajemen'],['draft','📝','Draf Brief'],['review','✅','Brief Coach'],['insight','📊','Analisis Insight'],['trainer','🎓','Trainer']];
  let state={mode:'chat',loaded:false,loading:false,data:{rules:[],examples:[],prompt_versions:[],content_pillars:[],master_prompts:[]},contextType:'',contextId:'',output:null,chat:[],busy:false};
  const canTrainer=()=>Auth.has('ai.manage');
  const key=()=>CHAT_KEY+String(Auth.session?.user?.id||Auth.session?.user?.username||'user');
  function loadChat(){try{const rows=JSON.parse(localStorage.getItem(key())||'[]');state.chat=Array.isArray(rows)?rows.slice(-30):[]}catch{state.chat=[]}}
  function saveChat(){try{localStorage.setItem(key(),JSON.stringify((state.chat||[]).slice(-30)))}catch{}}
  function configured(){const g=Store.systemSettings?.gemini_ai||{};return !!(g.enabled&&g.configured)}
  function page(){
    const active=MODES.some(x=>x[0]===state.mode)?state.mode:'chat';
    return `<div class="ai-studio-hero"><div><span class="badge badge-purple">Wadul AI Studio</span><h3>Asisten analisis, produksi, dan pembelajaran internal</h3><p>Gemini hanya berjalan ketika tombol ditekan. Aturan, contoh, dan data AI dimuat setelah menu ini dibuka sehingga login, Dashboard, Brief, Tugas, dan CRUD utama tidak bertambah berat.</p></div><span class="ai-performance-pill">⚡ Lazy load • tidak masuk bootstrap</span></div>
    <div class="ai-feature-cards"><div class="ai-feature-card"><b>🔥→📝</b><strong>Draf Brief dari Hot Issue</strong><span>Mengubah isu terpilih menjadi draf yang tetap diperiksa manusia.</span></div><div class="ai-feature-card"><b>🗂→✅</b><strong>Brief Coach</strong><span>Menilai kelengkapan dan memberi versi perbaikan tanpa menulis otomatis.</span></div><div class="ai-feature-card"><b>📡→💡</b><strong>Analisis Insight</strong><span>Menjelaskan angka lintas platform menjadi temuan dan rekomendasi praktis.</span></div></div>
    ${!configured()?'<div class="login-note" style="margin-bottom:14px"><strong>Gemini belum siap.</strong><br>Aktifkan Gemini dan simpan API key melalui Pengaturan terlebih dahulu.</div>':''}
    <div class="ai-studio-tabs">${MODES.filter(x=>x[0]!=='trainer'||canTrainer()).map(x=>`<button type="button" class="ai-studio-tab ${active===x[0]?'active':''}" data-ai-mode="${x[0]}">${x[1]} ${x[2]}</button>`).join('')}</div>
    <div id="aiStudioWorkspace">${workspace(active)}</div>`;
  }
  function options(rows,labelFn,selected){return `<option value="">Pilih data...</option>${(rows||[]).map(x=>`<option value="${Utils.esc(x.id)}" ${String(x.id)===String(selected||'')?'selected':''}>${Utils.esc(labelFn(x))}</option>`).join('')}`}
  function contextSummary(){if(!state.contextId)return '<div class="ai-context-box"><strong>Belum ada konteks terpilih</strong><p>Pilih data agar jawaban Gemini lebih akurat dan tidak membaca seluruh database.</p></div>';let row=null;if(state.contextType==='HOT_ISSUE')row=Store.hotIssueById(state.contextId)||Store.hotIssues.find(x=>String(x.id)===String(state.contextId));else if(['BRIEF','INSIGHT'].includes(state.contextType))row=Store.briefById(state.contextId);else if(state.contextType==='RAPAT')row=Store.meetings.find(x=>String(x.id)===String(state.contextId));return `<div class="ai-context-box"><strong>${Utils.esc(row?.judul||row?.judul_rapat||row?.judul_tugas||state.contextId)}</strong><p>${Utils.esc((row?.deskripsi||row?.detail_brief||row?.agenda||'').slice(0,240)||'Konteks dipilih dari database aplikasi.')}</p></div>`}
  function workspace(mode){if(mode==='chat')return chatWorkspace();if(mode==='draft')return draftWorkspace();if(mode==='review')return reviewWorkspace();if(mode==='insight')return insightWorkspace();return trainerWorkspace()}
  function chatWorkspace(){const chat=state.chat||[];return `<div class="ai-studio-grid"><section class="ai-panel"><h4>Chat Manajemen</h4><p>Pilih peran dan konteks. Riwayat chat disimpan lokal di perangkat, bukan dimuat saat login.</p><div class="form-grid"><div class="form-group"><label>Peran AI</label><select class="select" id="aiChatMode"><option>Asisten Manajemen</option><option>Analis Hot Issue</option><option>Brief Coach</option><option>Analis Insight</option><option>Content Assistant</option><option>Asisten Rapat</option></select></div><div class="form-group"><label>Jenis Konteks</label><select class="select" id="aiChatContextType"><option value="">Tanpa konteks khusus</option><option value="HOT_ISSUE" ${state.contextType==='HOT_ISSUE'?'selected':''}>Hot Issue</option><option value="BRIEF" ${state.contextType==='BRIEF'?'selected':''}>Brief</option><option value="INSIGHT" ${state.contextType==='INSIGHT'?'selected':''}>Insight Brief</option><option value="RAPAT" ${state.contextType==='RAPAT'?'selected':''}>Rapat</option></select></div><div class="form-group full"><label>Data Konteks</label><select class="select" id="aiChatContextId">${contextOptions(state.contextType,state.contextId)}</select></div></div><div class="ai-chat-stream" id="aiChatStream">${chat.length?chat.map(m=>`<div class="ai-message ${m.role}">${Utils.esc(m.text)}<small>${Utils.formatDateTime(m.at)}</small></div>`).join(''):'<div class="ai-studio-loading" style="min-height:120px">Mulai percakapan dengan konteks yang jelas.</div>'}</div><div class="ai-chat-input"><textarea class="textarea" id="aiChatMessage" placeholder="Contoh: Dari Brief ini, apa bagian yang paling berisiko membingungkan masyarakat?"></textarea><button class="btn btn-primary" id="aiChatSend" ${configured()?'':'disabled'}>Kirim</button></div></section><aside class="ai-panel"><h4>Konteks Aktif</h4><p>Gemini menerima hanya konteks yang dipilih dan aturan trainer aktif.</p><div id="aiContextSummary">${contextSummary()}</div><div class="backup-status"><div class="backup-status-line"><span>Model</span><strong>${Utils.esc(Store.systemSettings?.gemini_ai?.model||'-')}</strong></div><div class="backup-status-line"><span>Penulisan data</span><strong>Read-first</strong></div><div class="backup-status-line"><span>Aksi eksternal</span><strong>Perlu konfirmasi manusia</strong></div></div><button class="btn btn-sm" id="aiClearChat" style="margin-top:12px">Hapus Riwayat Lokal</button></aside></div>`}
  function contextOptions(type,selected){if(type==='HOT_ISSUE')return options(Store.hotIssues,x=>`${x.judul||x.id} • ${x.urgensi||'-'}`,selected);if(type==='BRIEF'||type==='INSIGHT')return options(Store.briefs.filter(x=>!x.archived),x=>`${x.judul||x.id} • ${x.status||'-'}`,selected);if(type==='RAPAT')return options(Store.meetings,x=>x.judul_rapat||x.id,selected);return '<option value="">Tidak diperlukan</option>'}
  function aiPillars(){const rows=state.data?.content_pillars||[];return rows.length?rows.filter(x=>String(x.name||'').trim().toLowerCase()!=='infografis'):Config.pillars.map((name,i)=>({id:'PIL-'+String(i+1).padStart(3,'0'),name,default_master_prompt_id:''}))}
  function masterPromptForPillar(pillarId){const pillars=aiPillars(),pillar=pillars.find(x=>String(x.id)===String(pillarId)),rows=state.data?.master_prompts||[];return rows.find(x=>String(x.id)===String(pillar?.default_master_prompt_id)&&String(x.status||'Aktif').toLowerCase()==='aktif')||rows.find(x=>String(x.content_pillar_id)===String(pillarId)&&String(x.status||'Aktif').toLowerCase()==='aktif')||null}
  function goalsOf(d){const value=d?.tujuan??d?.tujuan_konten??[];if(Array.isArray(value))return value.map(x=>String(x||'').trim()).filter(Boolean);return String(value||'').split(/\n+/).map(x=>x.replace(/^\s*[•*-]\s*/,'').trim()).filter(Boolean)}
  function draftHotCandidates(){const hotIds=new Set((Store.hotIssues||[]).map(h=>String(h.id))),current=state.contextType==='HOT_ISSUE'?String(state.contextId||''):'',linked=new Set();(Store.briefs||[]).forEach(b=>{if(b.archived)return;[b.hot_issue_id,b.source_id].filter(Boolean).map(String).forEach(id=>{if(hotIds.has(id))linked.add(id)})});const status=h=>{const raw=String(h?.status||h?.status_tindak_lanjut||'').trim().toLowerCase();if(['dijadikan brief','sudah dijadikan brief','brief'].includes(raw))return 'Dijadikan Brief';if(['selesai','sudah ditindaklanjuti','sudah'].includes(raw))return 'Selesai';if(['proses','sedang diproses','ditindaklanjuti','dipantau','monitoring'].includes(raw))return 'Dipantau';if(['diabaikan','abaikan'].includes(raw))return 'Diabaikan';return 'Baru'};return (Store.hotIssues||[]).filter(h=>String(h.id)===current||(status(h)==='Baru'&&!linked.has(String(h.id)))).sort((a,b)=>String(b.updated_at||b.tanggal||'').localeCompare(String(a.updated_at||a.tanggal||'')))}
  function goalsText(d){return goalsOf(d).map(x=>'• '+x).join('\n')}
  function draftCopyText(out){const d=out?.draft||out||{};return ['*BRIEF KONTEN WADUL GUS’E*','','*Judul:*',String(d.judul||'').trim(),'', '*Tujuan:*',goalsText(d),'',String(d.detail_brief||'').trim()].join('\n').trim()}
  function draftWorkspace(){const pillars=aiPillars(),selectedPillar=String(state.draftPillarId||pillars[0]?.id||''),mp=masterPromptForPillar(selectedPillar);return `<div class="ai-studio-grid"><section class="ai-panel"><h4>Buat Draf Brief dari Hot Issue</h4><p>Pilih Pilar Konten terlebih dahulu. Sistem hanya memakai Master Prompt yang terhubung dengan pilar tersebut dan tidak menggunakan fallback tersembunyi.</p><div class="form-grid"><div class="form-group"><label>Hot Issue</label><select class="select" id="aiDraftHotId">${options(draftHotCandidates(),x=>`${x.judul||x.id} • Baru • ${x.kategori||'Belum kategori'}`,state.contextType==='HOT_ISSUE'?state.contextId:'')}</select><div class="file-note">Hanya Hot Issue Baru yang belum ditautkan ke Brief lain.</div></div><div class="form-group"><label>Pilar Konten *</label><select class="select" id="aiDraftPillarId">${pillars.map(x=>`<option value="${Utils.esc(x.id)}" ${String(x.id)===selectedPillar?'selected':''}>${Utils.esc(x.name)}</option>`).join('')}</select></div><div class="form-group full"><label>Master Prompt Aktif</label><div class="ai-context-box" id="aiDraftMasterPromptInfo">${mp?`<strong>${Utils.esc(mp.name)} • v${Utils.esc(mp.version||'-')}</strong><p>${Utils.esc((mp.required_sections||[]).join(' → ')||'Struktur mengikuti master prompt aktif.')}</p>`:'<strong>Master Prompt belum tersedia</strong><p>Atur master prompt untuk Pilar Konten ini. Sistem tidak akan memakai prompt Tindak Lanjut sebagai fallback.</p>'}</div></div></div><div class="actions" style="margin-top:12px"><button class="btn btn-primary" id="aiGenerateDraft" ${configured()&&mp?'':'disabled'}>✨ Buat Draf Brief</button></div><div id="aiDraftOutput">${state.mode==='draft'&&state.output?renderDraft(state.output):'<div class="ai-output"><p class="cell-sub">Pilih Hot Issue dan Pilar Konten lalu buat draf.</p></div>'}</div></section><aside class="ai-panel"><h4>Pengaman</h4><p>AI hanya menghasilkan Judul, Tujuan, dan Detail Brief. Metadata pilar serta master prompt disimpan terpisah untuk audit.</p><div class="backup-status"><div class="backup-status-line"><span>Fakta resmi</span><strong>Wajib verifikasi</strong></div><div class="backup-status-line"><span>Fallback prompt</span><strong>Tidak digunakan</strong></div><div class="backup-status-line"><span>Penyimpanan</span><strong>Setelah konfirmasi manusia</strong></div></div></aside></div>`}
  function reviewWorkspace(){return `<div class="ai-studio-grid"><section class="ai-panel"><h4>Periksa dan Sempurnakan Brief</h4><p>Gemini memberi skor, kekuatan, kekurangan, risiko klaim, dan versi perbaikan.</p><div class="form-group"><label>Brief</label><select class="select" id="aiReviewBriefId">${options(Store.briefs.filter(x=>!x.archived),x=>`${x.judul||x.id} • ${x.status||'-'}`,state.contextType==='BRIEF'?state.contextId:'')}</select></div><div class="actions" style="margin-top:12px"><button class="btn btn-primary" id="aiReviewBrief" ${configured()?'':'disabled'}>✨ Periksa Brief</button></div><div id="aiReviewOutput">${state.mode==='review'&&state.output?renderReview(state.output):'<div class="ai-output"><p class="cell-sub">Pilih Brief untuk diperiksa.</p></div>'}</div></section><aside class="ai-panel"><h4>Kriteria Utama</h4><p>Kejelasan tujuan, alur, CTA, target audiens, kebutuhan visual, risiko klaim, dan kesiapan produksi.</p></aside></div>`}
  function insightWorkspace(){const candidates=Store.briefs.filter(x=>!x.archived);return `<div class="ai-studio-grid"><section class="ai-panel"><h4>Analisis Naratif Performa Konten</h4><p>Gemini menjelaskan metrik yang sudah dihitung sistem. AI tidak menghitung ulang atau menciptakan angka.</p><div class="form-group"><label>Brief dengan Insight</label><select class="select" id="aiInsightBriefId">${options(candidates,x=>`${x.judul||x.id} • Insight ${Utils.num(x.insight_reach||0)}`,state.contextType==='INSIGHT'?state.contextId:'')}</select></div><div class="actions" style="margin-top:12px"><button class="btn btn-primary" id="aiAnalyzeInsight" ${configured()?'':'disabled'}>✨ Analisis Performa</button></div><div id="aiInsightOutput">${state.mode==='insight'&&state.output?renderInsight(state.output):'<div class="ai-output"><p class="cell-sub">Pilih Brief yang sudah memiliki data Insight.</p></div>'}</div></section><aside class="ai-panel"><h4>Sumber Analisis</h4><p>Data per platform, nilai/grade, target Brief, confidence pembacaan extension, serta ringkasan komentar bila tersedia.</p></aside></div>`}
  function trainerWorkspace(){if(!canTrainer())return '<div class="card empty">Trainer hanya tersedia untuk SUPERADMIN.</div>';const d=state.data||{},rules=d.rules||[],examples=d.examples||[];return `<div class="ai-studio-grid"><section class="ai-panel"><h4>Trainer Aturan</h4><p>Aturan aktif disisipkan hanya saat fitur AI dipanggil. Perubahan trainer tidak mengubah revisi data inti dan tidak memicu reload Dashboard.</p><form id="aiRuleForm"><div class="form-grid"><div class="form-group"><label>Nama Aturan</label><input class="input" name="name" required placeholder="Contoh: Struktur Brief Edukasi"></div><div class="form-group"><label>Berlaku untuk</label><select class="select" name="scope"><option>Semua</option><option>Draf Brief</option><option>Brief Coach</option><option>Analisis Insight</option><option>Asisten Manajemen</option><option>Content Assistant</option></select></div><div class="form-group full"><label>Instruksi</label><textarea class="textarea" name="instruction" required placeholder="Contoh: Setiap Brief edukasi harus memiliki hook, masalah, data, solusi, dan CTA."></textarea></div><div class="form-group"><label>Status</label><select class="select" name="status"><option>Aktif</option><option>Draf</option></select></div><div class="form-group"><label>Prioritas</label><input class="input" type="number" name="priority" min="0" max="100" value="50"></div></div><button class="btn btn-primary" type="submit" style="margin-top:12px">Simpan Aturan</button></form><div class="ai-output-section"><strong>Daftar Aturan</strong><div class="ai-trainer-list" id="aiRuleList">${rules.length?rules.map(ruleCard).join(''):'<div class="cell-sub">Belum ada aturan.</div>'}</div></div></section><aside class="ai-panel"><h4>Contoh Jawaban Terbaik</h4><p>Contoh terverifikasi membantu menjaga gaya dan struktur hasil Gemini.</p><form id="aiExampleForm"><div class="form-group"><label>Kategori</label><select class="select" name="category"><option>Semua</option><option>Draf Brief</option><option>Brief Coach</option><option>Analisis Insight</option><option>Content Assistant</option></select></div><div class="form-group" style="margin-top:9px"><label>Input</label><textarea class="textarea" name="input_text" required></textarea></div><div class="form-group" style="margin-top:9px"><label>Output yang Diharapkan</label><textarea class="textarea" name="expected_output" required></textarea></div><div class="form-group" style="margin-top:9px"><label>Tag</label><input class="input" name="tags" placeholder="edukasi, formal, singkat"></div><input type="hidden" name="status" value="Aktif"><button class="btn btn-primary" type="submit" style="margin-top:12px">Simpan Contoh</button></form><div class="ai-output-section"><strong>Daftar Contoh</strong><div class="ai-trainer-list" id="aiExampleList">${examples.length?examples.map(exampleCard).join(''):'<div class="cell-sub">Belum ada contoh.</div>'}</div></div></aside></div>`}
  function ruleCard(r){return `<div class="ai-trainer-card"><div class="ai-trainer-card-head"><strong>${Utils.esc(r.name||'Aturan')}</strong><button class="btn btn-sm btn-danger" data-ai-delete-rule="${Utils.esc(r.id)}">Hapus</button></div><p>${Utils.esc(r.instruction||'')}</p><div class="ai-trainer-meta"><span class="badge badge-purple">${Utils.esc(r.scope||'Semua')}</span><span class="badge ${r.status==='Aktif'?'badge-green':'badge-gray'}">${Utils.esc(r.status||'Draf')}</span><span class="badge badge-gray">Prioritas ${Number(r.priority)||0}</span></div></div>`}
  function exampleCard(r){return `<div class="ai-trainer-card"><div class="ai-trainer-card-head"><strong>${Utils.esc(r.category||'Contoh')}</strong><button class="btn btn-sm btn-danger" data-ai-delete-example="${Utils.esc(r.id)}">Hapus</button></div><p><b>Input:</b> ${Utils.esc((r.input_text||'').slice(0,220))}</p><p><b>Output:</b> ${Utils.esc((r.expected_output||'').slice(0,260))}</p></div>`}
  const list=(title,rows)=>`<div class="ai-output-section"><strong>${Utils.esc(title)}</strong>${rows?.length?`<ul class="ai-output-list">${rows.map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul>`:'<p>-</p>'}</div>`;
  function feedbackButtons(feature,type,id,raw){return `<div class="ai-result-actions"><button class="btn btn-sm btn-soft" data-ai-feedback="Sesuai" data-feature="${Utils.esc(feature)}" data-context-type="${Utils.esc(type)}" data-context-id="${Utils.esc(id)}">👍 Sesuai</button><button class="btn btn-sm" data-ai-feedback="Perlu Koreksi" data-feature="${Utils.esc(feature)}" data-context-type="${Utils.esc(type)}" data-context-id="${Utils.esc(id)}">👎 Koreksi</button></div><textarea class="hidden" data-ai-raw-output>${Utils.esc(JSON.stringify(raw))}</textarea>`}
  function renderDraft(out){const d=out?.draft||out||{},m=out?.metadata||{},v=out?.validation||{},valid=String(v.status||m.validation_status)==='VALID',errors=Array.isArray(v.errors)?v.errors:[];return `<div class="ai-output"><div class="ai-draft-meta"><span class="badge badge-purple">${Utils.esc(m.content_pillar_name||'-')}</span><span class="badge badge-gray">${Utils.esc(m.master_prompt_name||'-')} • v${Utils.esc(m.master_prompt_version||'-')}</span><span class="badge ${valid?'badge-green':'badge-orange'}">${Utils.esc(v.status||m.validation_status||'Belum divalidasi')}</span>${v.repaired?'<span class="badge badge-blue">Diperbaiki otomatis 1×</span>':''}</div>${errors.length?`<div class="login-note"><strong>Validasi belum lulus.</strong><br>${errors.map(Utils.esc).join('<br>')}</div>`:''}<div class="ai-output-section"><strong>Judul</strong><p>${Utils.esc(d.judul||'-')}</p></div><div class="ai-output-section"><strong>Tujuan</strong><p>${Utils.esc(goalsText(d)||'-')}</p></div><div class="ai-output-section"><strong>Detail Brief</strong><pre class="ai-draft-detail">${Utils.esc(d.detail_brief||'-')}</pre></div><div class="ai-result-actions"><button class="btn btn-primary" id="aiUseDraft" ${valid?'':'disabled'}>Gunakan sebagai Draf Brief</button><button class="btn" data-ai-copy-draft>Salin Hasil</button></div>${feedbackButtons('Draf Brief','HOT_ISSUE',out.context_id||state.contextId,out)}</div>`}
  function renderReview(out){const r=out?.review||out;return `<div class="ai-output"><h4>Skor ${Number(r.score)||0}/100 • ${Utils.esc(r.status||'')}</h4>${list('Kekuatan',r.strengths)}${list('Yang Kurang',r.gaps)}${list('Rekomendasi',r.recommendations)}<div class="ai-output-section"><strong>Versi Detail Brief yang Disarankan</strong><p>${Utils.esc(r.improved_detail_brief||'-')}</p></div>${list('Fakta yang Perlu Diverifikasi',r.missing_facts_to_verify)}<div class="ai-result-actions"><button class="btn btn-primary" id="aiOpenImprovedBrief">Buka Edit dengan Saran</button><button class="btn" data-ai-copy-result>Salin Hasil</button></div>${feedbackButtons('Brief Coach','BRIEF',out.context_id||state.contextId,out)}</div>`}
  function renderInsight(out){const n=out?.narrative||out;return `<div class="ai-output"><h4>Ringkasan Eksekutif</h4><div class="ai-output-section"><p>${Utils.esc(n.executive_summary||'-')}</p></div>${list('Temuan Utama',n.key_findings)}${list('Kekuatan',n.strengths)}${list('Kelemahan',n.weaknesses)}${list('Perbandingan Platform',n.platform_comparison)}<div class="ai-output-section"><strong>Respons Audiens</strong><p>${Utils.esc(n.audience_response||'-')}</p></div>${list('Rekomendasi',n.recommendations)}${list('Ide Konten Lanjutan',n.next_content_ideas)}${list('Keterbatasan',n.limitations)}<div class="ai-result-actions"><button class="btn btn-primary" id="aiUseInsightNarrative">Masukkan ke Hasil Performa</button><button class="btn" data-ai-copy-result>Salin Hasil</button></div>${feedbackButtons('Analisis Insight','BRIEF',out.context_id||state.contextId,out)}</div>`}
  function setMode(mode){state.mode=mode;state.output=null;const box=Utils.q('#aiStudioWorkspace');if(box){box.innerHTML=workspace(mode);bindWorkspace()};Utils.qa('[data-ai-mode]').forEach(x=>x.classList.toggle('active',x.dataset.aiMode===mode))}
  async function loadData(force=false){
    if(state.loading||state.loaded&&!force)return;state.loading=true;
    const apply=()=>{state.loaded=true;if(location.hash==='#aistudio'){const box=Utils.q('#aiStudioWorkspace');if(box){box.innerHTML=workspace(state.mode);bindWorkspace()}}};
    try{state.data=await API.call('getAiStudioData',{}, {skipQueue:true});apply()}
    catch(e){
      const missing=/Sheet\s+AI_|AI_RULES|AI_EXAMPLES|AI_FEEDBACK|AI_PROMPT_VERSIONS/i.test(String(e?.message||''));
      if(missing&&Auth.has('ai.manage')){
        try{Utils.toast('Menyiapkan struktur Wadul AI Studio...');await API.call('repairAiStudioSetup',{}, {skipQueue:true});state.data=await API.call('getAiStudioData',{}, {skipQueue:true});apply();Utils.toast('Wadul AI Studio siap digunakan','success')}
        catch(repairErr){Utils.toast('AI Studio belum siap: '+repairErr.message,'error')}
      }else Utils.toast('AI Studio gagal dimuat: '+e.message,'error')
    }finally{state.loading=false}
  }
  async function runAction(action,payload,outputId,renderer){if(state.busy)return;state.busy=true;const box=Utils.q('#'+outputId);if(box)box.innerHTML='<div class="ai-output"><div class="skeleton" style="height:90px"></div><p class="cell-sub">Gemini sedang memproses...</p></div>';try{const out=await API.call(action,payload,{skipQueue:true});state.output=out;if(box)box.innerHTML=renderer(out);bindResult()}catch(e){if(box)box.innerHTML=`<div class="ai-output"><p class="cell-sub">${Utils.esc(e.message)}</p></div>`;Utils.toast(e.message,'error')}finally{state.busy=false}}
  function bindResult(){const copyDraft=Utils.q('[data-ai-copy-draft]');if(copyDraft)copyDraft.onclick=()=>Utils.copy(draftCopyText(state.output));const copy=Utils.q('[data-ai-copy-result]');if(copy)copy.onclick=()=>Utils.copy(JSON.stringify(state.output,null,2));const use=Utils.q('#aiUseDraft');if(use)use.onclick=useDraft;const improved=Utils.q('#aiOpenImprovedBrief');if(improved)improved.onclick=useImprovedBrief;const narrative=Utils.q('#aiUseInsightNarrative');if(narrative)narrative.onclick=useInsightNarrative;Utils.qa('[data-ai-feedback]').forEach(btn=>btn.onclick=()=>sendFeedback(btn))}
  function useDraft(){const d=state.output?.draft,m=state.output?.metadata||{},status=state.output?.validation?.status||m.validation_status;if(!d)return;if(status!=='VALID')return Utils.toast('Hasil AI belum lulus validasi dan tidak dapat digunakan sebagai draf.','error');const id=state.output?.context_id||state.contextId,goals=goalsText(d);const message=`Gunakan hasil AI sebagai Draf Brief?\n\nPilar Konten:\n${m.content_pillar_name||'-'}\n\nMaster Prompt:\n${m.master_prompt_name||'-'} • v${m.master_prompt_version||'-'}\n\nData yang akan diisi:\n- Judul\n- Tujuan\n- Detail Brief`;if(!confirm(message))return;BriefModule.openForm({tanggal:Utils.today(),judul:d.judul||'',detail_brief:d.detail_brief||'',tujuan_konten:goals,content_pillar_id:m.content_pillar_id||'',konten_pilar:m.content_pillar_name||'',master_prompt_id:m.master_prompt_id||'',master_prompt_name:m.master_prompt_name||'',master_prompt_version:m.master_prompt_version||'',source_id:m.source_id||id,validation_status:m.validation_status||state.output?.validation?.status||'',kategori_konten:'Video',target_audience:[],custom_audience:'',hot_issue_id:id,deadline:Utils.today(),status:'Draft',approval_status:'Draft',hasil_performa:''})}
  function useImprovedBrief(){const r=state.output?.review,id=state.output?.context_id||state.contextId,b=Store.briefById(id);if(!r||!b)return;BriefModule.openForm({...b,judul:r.improved_judul||b.judul,tujuan_konten:r.improved_tujuan||b.tujuan_konten,detail_brief:r.improved_detail_brief||b.detail_brief})}
  function useInsightNarrative(){const n=state.output?.narrative,id=state.output?.context_id||state.contextId,b=Store.briefById(id);if(!n||!b)return;const text=[n.executive_summary,...(n.key_findings||[]).map(x=>'• '+x),'Rekomendasi:',...(n.recommendations||[]).map(x=>'• '+x),'Keterbatasan:',...(n.limitations||[]).map(x=>'• '+x)].join('\n');BriefModule.openForm({...b,hasil_performa:text})}
  async function sendFeedback(btn){const rating=btn.dataset.aiFeedback,correction=rating==='Perlu Koreksi'?prompt('Tuliskan koreksi atau jawaban yang seharusnya:','')||'':'';try{await API.call('saveAiFeedback',{feature:btn.dataset.feature,context_type:btn.dataset.contextType,context_id:btn.dataset.contextId,rating,original_output:JSON.stringify(state.output),corrected_output:correction},{skipQueue:true});Utils.toast('Feedback AI tersimpan','success')}catch(e){Utils.toast(e.message,'error')}}
  function bindWorkspace(){
    if(state.mode==='chat'){const type=Utils.q('#aiChatContextType'),id=Utils.q('#aiChatContextId');if(type)type.onchange=()=>{state.contextType=type.value;state.contextId='';id.innerHTML=contextOptions(state.contextType,'');Utils.q('#aiContextSummary').innerHTML=contextSummary()};if(id)id.onchange=()=>{state.contextId=id.value;Utils.q('#aiContextSummary').innerHTML=contextSummary()};const send=Utils.q('#aiChatSend');if(send)send.onclick=async()=>{const message=Utils.q('#aiChatMessage').value.trim();if(!message)return;const mode=Utils.q('#aiChatMode').value;state.chat.push({role:'user',text:message,at:Utils.isoNow()});saveChat();Utils.q('#aiChatMessage').value='';Utils.q('#aiChatStream').innerHTML=state.chat.map(m=>`<div class="ai-message ${m.role}">${Utils.esc(m.text)}<small>${Utils.formatDateTime(m.at)}</small></div>`).join('')+'<div class="ai-message assistant">Gemini sedang memproses...</div>';try{const out=await API.call('aiStudioChat',{mode,message,context_type:state.contextType,context_id:state.contextId},{skipQueue:true}),r=out.result||{};state.chat.push({role:'assistant',text:[r.answer,(r.action_suggestions||[]).length?'\nSaran:\n• '+r.action_suggestions.join('\n• '):'',(r.warnings||[]).length?'\nCatatan:\n• '+r.warnings.join('\n• '):''].join(''),at:Utils.isoNow()});saveChat();setMode('chat')}catch(e){state.chat.push({role:'assistant',text:'Gagal: '+e.message,at:Utils.isoNow()});saveChat();setMode('chat')}};const clear=Utils.q('#aiClearChat');if(clear)clear.onclick=()=>{state.chat=[];saveChat();setMode('chat')}}
    if(state.mode==='draft'){const btn=Utils.q('#aiGenerateDraft'),sel=Utils.q('#aiDraftHotId'),pillarSel=Utils.q('#aiDraftPillarId');if(pillarSel)pillarSel.onchange=()=>{state.draftPillarId=pillarSel.value;state.output=null;setMode('draft')};if(btn)btn.onclick=()=>{state.contextType='HOT_ISSUE';state.contextId=sel.value;state.draftPillarId=pillarSel?.value||'';if(!state.contextId)return Utils.toast('Pilih Hot Issue.','error');const mp=masterPromptForPillar(state.draftPillarId);if(!mp)return Utils.toast('Master Prompt untuk Pilar Konten ini belum tersedia.','error');runAction('aiDraftBriefFromHotIssue',{hot_issue_id:state.contextId,content_pillar_id:state.draftPillarId,master_prompt_id:mp.id},'aiDraftOutput',renderDraft)}}
    if(state.mode==='review'){const btn=Utils.q('#aiReviewBrief'),sel=Utils.q('#aiReviewBriefId');if(btn)btn.onclick=()=>{state.contextType='BRIEF';state.contextId=sel.value;if(!state.contextId)return Utils.toast('Pilih Brief.','error');runAction('aiReviewBrief',{brief_id:state.contextId},'aiReviewOutput',renderReview)}}
    if(state.mode==='insight'){const btn=Utils.q('#aiAnalyzeInsight'),sel=Utils.q('#aiInsightBriefId');if(btn)btn.onclick=()=>{state.contextType='INSIGHT';state.contextId=sel.value;if(!state.contextId)return Utils.toast('Pilih Brief.','error');runAction('aiAnalyzeInsightNarrative',{brief_id:state.contextId},'aiInsightOutput',renderInsight)}}
    if(state.mode==='trainer'){const rf=Utils.q('#aiRuleForm');if(rf)rf.onsubmit=async e=>{e.preventDefault();const record=Utils.formData(rf),btn=rf.querySelector('button');btn.disabled=true;try{await API.call('saveAiRule',{record},{skipQueue:true});rf.reset();await loadData(true);setMode('trainer');Utils.toast('Aturan trainer disimpan','success')}catch(err){Utils.toast(err.message,'error')}finally{btn.disabled=false}};const ef=Utils.q('#aiExampleForm');if(ef)ef.onsubmit=async e=>{e.preventDefault();const record=Utils.formData(ef),btn=ef.querySelector('button');btn.disabled=true;try{await API.call('saveAiExample',{record},{skipQueue:true});ef.reset();await loadData(true);setMode('trainer');Utils.toast('Contoh AI disimpan','success')}catch(err){Utils.toast(err.message,'error')}finally{btn.disabled=false}};Utils.qa('[data-ai-delete-rule]').forEach(btn=>btn.onclick=async()=>{if(!confirm('Hapus aturan ini?'))return;await API.call('deleteAiRule',{id:btn.dataset.aiDeleteRule},{skipQueue:true});await loadData(true);setMode('trainer')});Utils.qa('[data-ai-delete-example]').forEach(btn=>btn.onclick=async()=>{if(!confirm('Hapus contoh ini?'))return;await API.call('deleteAiExample',{id:btn.dataset.aiDeleteExample},{skipQueue:true});await loadData(true);setMode('trainer')})}
    bindResult();
  }
  function init(){loadChat();Utils.qa('[data-ai-mode]').forEach(btn=>btn.onclick=()=>setMode(btn.dataset.aiMode));bindWorkspace();loadData(false)}
  async function preload(){await loadData(false);return state.data}
  function openWithContext(mode,id){state.mode=mode;state.contextType=mode==='draft'?'HOT_ISSUE':mode==='review'?'BRIEF':'INSIGHT';state.contextId=String(id||'');state.output=null;App.navigate('aistudio');}
  return {page,init,preload,openWithContext};
})();

/* ================================================================
   THEME MODULE — LIGHT / DARK / SYSTEM
================================================================ */
const Theme = (() => {
  const KEY='mwg_theme_mode',ACCENT_KEY='mwg_theme_accent',MODES=['system','light','dark'],DEFAULT_ACCENT='#db2777';
  const PRESETS=[['Magenta','#db2777'],['Maroon','#9f1239'],['Biru','#2563eb'],['Emerald','#059669'],['Oranye','#ea580c'],['Violet','#7c3aed']];
  const media=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
  const safeGet=(k,f='')=>{try{return localStorage.getItem(k)||f}catch{return f}};
  const safeSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
  const mode=()=>safeGet(KEY,'system');
  const accent=()=>normalizeHex(safeGet(ACCENT_KEY,DEFAULT_ACCENT))||DEFAULT_ACCENT;
  const resolved=m=>m==='dark'||(m==='system'&&media?.matches)?'dark':'light';
  function normalizeHex(v){v=String(v||'').trim();if(/^#[0-9a-f]{6}$/i.test(v))return v.toLowerCase();if(/^[0-9a-f]{6}$/i.test(v))return '#'+v.toLowerCase();return ''}
  function mix(hex,target,ratio){hex=normalizeHex(hex)||DEFAULT_ACCENT;target=normalizeHex(target)||'#000000';ratio=Math.max(0,Math.min(1,Number(ratio)||0));const a=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)),b=[1,3,5].map(i=>parseInt(target.slice(i,i+2),16)),c=a.map((x,i)=>Math.round(x+(b[i]-x)*ratio));return '#'+c.map(x=>x.toString(16).padStart(2,'0')).join('')}
  function applyAccent(next=accent(),persist=true){next=normalizeHex(next)||DEFAULT_ACCENT;if(persist)safeSet(ACCENT_KEY,next);const root=document.documentElement,primary2=mix(next,'#000000',.18),soft=mix(next,'#ffffff',.38),sidebar=mix(next,'#120812',.68),sideMuted=mix(next,'#ffffff',.62),sideText=mix(next,'#ffffff',.80);root.style.setProperty('--primary',next);root.style.setProperty('--primary-2',primary2);root.style.setProperty('--accent',soft);root.style.setProperty('--sidebar-bg',sidebar);root.style.setProperty('--sidebar-muted',sideMuted);root.style.setProperty('--sidebar-text',sideText);root.dataset.accentTheme='custom';const active=resolved(mode());const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=active==='dark'?'#0b0e14':sidebar;syncAccentControls();return next}
  function apply(next=mode(),persist=true){if(!MODES.includes(next))next='system';if(persist)safeSet(KEY,next);const active=resolved(next);document.documentElement.dataset.theme=active;document.documentElement.dataset.themeMode=next;document.documentElement.style.colorScheme=active;applyAccent(accent(),false);syncButtons();return next}
  function icon(){const m=mode();return m==='dark'?'☾':m==='light'?'☀':'◐'}
  function label(){return {system:'Ikuti Perangkat',light:'Terang',dark:'Gelap'}[mode()]||'Tema'}
  function cycle(){const m=mode(),next=m==='system'?'light':m==='light'?'dark':'system';apply(next);Utils.toast('Tema: '+label(),'success')}
  function syncButtons(){document.querySelectorAll('[data-theme-icon]').forEach(x=>x.textContent=icon());document.querySelectorAll('[data-theme-mode]').forEach(x=>{const active=x.dataset.themeMode===mode();x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});document.querySelectorAll('[data-theme-active-label]').forEach(x=>x.textContent=label())}
  function syncAccentControls(){const a=accent();document.querySelectorAll('[data-theme-swatch]').forEach(x=>x.classList.toggle('active',normalizeHex(x.dataset.themeSwatch)===a));const picker=document.querySelector('#customThemeColor');if(picker&&picker.value!==a)picker.value=a;const hex=document.querySelector('#customThemeHex');if(hex&&hex.value.toLowerCase()!==a)hex.value=a.toUpperCase();document.querySelectorAll('[data-theme-accent-label]').forEach(x=>x.textContent=a.toUpperCase())}
  function settingsHtml(){return `<div class="card card-pad"><div class="section-title"><h3>Tampilan & Tema</h3><p>Tema disimpan pada perangkat ini. Tidak ada request server dan tidak memengaruhi kecepatan aplikasi.</p></div><div class="theme-custom-grid"><div><h4 style="margin:0 0 8px">Mode Tampilan</h4><div class="theme-picker"><button type="button" class="theme-option" data-theme-mode="system"><span>◐</span>Ikuti Perangkat</button><button type="button" class="theme-option" data-theme-mode="light"><span>☀</span>Terang</button><button type="button" class="theme-option" data-theme-mode="dark"><span>☾</span>Gelap</button></div><h4 style="margin:18px 0 8px">Warna Utama</h4><div class="theme-palette">${PRESETS.map(([n,c])=>`<button type="button" class="theme-swatch" data-theme-swatch="${c}" title="${n}" aria-label="Tema ${n}" style="background:${c}"></button>`).join('')}</div><div class="theme-color-row"><input id="customThemeColor" class="theme-color-input" type="color" value="${accent()}"><input id="customThemeHex" class="input theme-hex" value="${accent().toUpperCase()}" maxlength="7"><button class="btn" type="button" id="resetCustomTheme">Reset</button></div><div class="theme-note">Mode: <strong data-theme-active-label>${label()}</strong> • Aksen: <strong data-theme-accent-label>${accent().toUpperCase()}</strong></div></div><div class="theme-preview"><div class="theme-preview-top"><span>MEDIA WADUL GUS'E</span><span>Preview</span></div><div class="theme-preview-body"><strong>Contoh tampilan</strong><span class="cell-sub">Warna diterapkan ke sidebar, tombol utama, aksen, badge, dan fokus input.</span><div class="theme-preview-buttons"><button class="btn btn-primary" type="button">Tombol Utama</button><button class="btn btn-soft" type="button">Tombol Soft</button><span class="badge badge-blue">Badge</span></div><div class="settings-inline-note">Custom theme hanya mengubah presentasi. Data, cache, dan koneksi server tidak disentuh.</div></div></div></div></div>`}
  function bindSettings(){document.querySelectorAll('[data-theme-mode]').forEach(btn=>btn.onclick=()=>apply(btn.dataset.themeMode));document.querySelectorAll('[data-theme-swatch]').forEach(btn=>btn.onclick=()=>applyAccent(btn.dataset.themeSwatch));const picker=document.querySelector('#customThemeColor'),hex=document.querySelector('#customThemeHex');if(picker)picker.oninput=()=>applyAccent(picker.value);if(hex)hex.onchange=()=>{const v=normalizeHex(hex.value);if(!v){hex.value=accent().toUpperCase();return Utils.toast('Format warna harus #RRGGBB','error')}applyAccent(v)};const reset=document.querySelector('#resetCustomTheme');if(reset)reset.onclick=()=>{applyAccent(DEFAULT_ACCENT);Utils.toast('Warna tema dikembalikan ke default','success')};syncButtons();syncAccentControls()}
  if(media){const change=()=>{if(mode()==='system')apply('system',false)};media.addEventListener?media.addEventListener('change',change):media.addListener?.(change)}
  apply(mode(),false);
  return {apply,applyAccent,cycle,icon,label,accent,settingsHtml,bindSettings,syncButtons,syncAccentControls};
})();

/* ================================================================
   SETTINGS MODULE
================================================================ */
const BackupSettings = (() => {
  let state={rows:[],total:0,total_pages:1,page:1,limit:10,retention_days:30,loaded:false,loading:false,last_backup_at:'',enabled:false};
  const formatBytes=n=>{n=Number(n)||0;if(n<1024)return n+' B';if(n<1048576)return (n/1024).toFixed(1)+' KB';return (n/1048576).toFixed(1)+' MB'};
  function pager(){const pages=Math.max(1,Number(state.total_pages)||Math.ceil((Number(state.total)||0)/(Number(state.limit)||10))),page=Math.min(Math.max(1,Number(state.page)||1),pages),nums=[];for(let p=Math.max(1,page-2);p<=Math.min(pages,page+2);p++)nums.push(`<button class="btn btn-sm ${p===page?'active':''}" type="button" data-backup-page="${p}">${p}</button>`);const from=state.total?(page-1)*state.limit+1:0,to=Math.min(state.total,page*state.limit);return `<div class="pagination-bar"><span class="pagination-info">Menampilkan ${from}–${to} dari ${state.total||0} backup • Halaman ${page}/${pages}</span>${pages>1?`<div class="pagination-controls"><button class="btn btn-sm" type="button" data-backup-page="${Math.max(1,page-1)}" ${page<=1?'disabled':''}>‹</button>${nums.join('')}<button class="btn btn-sm" type="button" data-backup-page="${Math.min(pages,page+1)}" ${page>=pages?'disabled':''}>›</button></div>`:''}</div>`}
  function html(){const disabled=API.isDemo();return `<div class="card card-pad backup-manager"><div class="backup-manager-head"><div class="section-title"><h3>Data Backup</h3><p>Backup database dengan pagination agar daftar tetap ringan. Backup hanya dimuat saat tab Data & Sinkronisasi dibuka.</p></div><button class="btn btn-primary" type="button" id="runDataBackup" ${disabled?'disabled':''}>🗄️ Backup Data Sekarang</button></div><div class="backup-manager-meta"><span class="badge badge-green">Hanya SUPERADMIN</span><span class="badge badge-blue">Retensi ${state.retention_days||30} hari</span><span class="badge badge-gray">${state.total||0} backup</span>${state.last_backup_at?`<span class="badge badge-gray">Terakhir ${Utils.formatDateTime(state.last_backup_at)}</span>`:''}${disabled?'<span class="badge badge-orange">Tidak tersedia pada Demo Lokal</span>':''}</div><div id="backupManagerList">${disabled?'<div class="backup-manager-loading">Hubungkan aplikasi ke Google Apps Script untuk membuat backup Spreadsheet.</div>':'<div class="backup-manager-loading">Memuat daftar backup...</div>'}</div></div>`}
  function render(){const box=Utils.q('#backupManagerList');if(!box)return;if(state.loading){box.innerHTML='<div class="backup-manager-loading">Memuat daftar backup...</div>';return}if(!state.rows.length){box.innerHTML='<div class="backup-manager-loading">Belum ada backup. Klik “Backup Data Sekarang” untuk membuat salinan pertama.</div>';return}box.innerHTML=`<div class="backup-manager-list">${state.rows.map((b,i)=>`<div class="backup-manager-row"><div><strong>${state.page===1&&i===0?'⭐ ':''}${Utils.esc(b.name||'Backup')}</strong><span>${Utils.formatDateTime(b.created_at)} • ${formatBytes(b.size)}</span></div><div class="backup-manager-actions"><button class="btn btn-sm" type="button" data-open-backup="${Utils.esc(b.url||'')}">Buka Drive</button><button class="btn btn-sm btn-soft" type="button" data-restore-settings-backup="${Utils.esc(b.id)}">Pulihkan</button></div></div>`).join('')}</div>${pager()}`;bindRows()}
  function bindRows(){Utils.qa('[data-open-backup]').forEach(btn=>btn.onclick=()=>{const url=btn.dataset.openBackup;if(url)window.open(url,'_blank','noopener')});Utils.qa('[data-restore-settings-backup]').forEach(btn=>btn.onclick=()=>restore(btn.dataset.restoreSettingsBackup));Utils.qa('[data-backup-page]').forEach(btn=>btn.onclick=()=>{const p=Number(btn.dataset.backupPage)||1;if(p!==state.page)load(p)})}
  async function load(page=state.page||1){if(API.isDemo())return;state.page=Math.max(1,Number(page)||1);state.loading=true;render();try{const out=await API.call('listBackups',{page:state.page,limit:state.limit},{skipQueue:true});state={...state,...out,rows:out.rows||[],loaded:true,loading:false,page:Number(out.page)||state.page,total_pages:Number(out.total_pages)||1};render()}catch(e){state.loading=false;const box=Utils.q('#backupManagerList');if(box)box.innerHTML=`<div class="backup-manager-loading">Gagal memuat backup: ${Utils.esc(e.message)}</div>`}}
  async function create(){const btn=Utils.q('#runDataBackup');if(!btn||btn.disabled)return;if(!confirm('Buat backup penuh database Spreadsheet sekarang?'))return;const old=btn.textContent;btn.disabled=true;btn.textContent='Membuat backup...';try{const out=await API.call('runBackupNow',{}, {skipQueue:true});Utils.toast('Backup berhasil dibuat: '+(out.name||''),'success');await load(1)}catch(e){Utils.toast(e.message,'error')}finally{btn.disabled=false;btn.textContent=old}}
  async function restore(id){const confirmation=prompt('PERINGATAN: seluruh data saat ini akan diganti dari backup.\nSistem otomatis membuat backup pengaman terlebih dahulu.\n\nKetik PULIHKAN untuk melanjutkan:');if(confirmation!=='PULIHKAN')return;try{Utils.toast('Pemulihan backup sedang diproses...');const out=await API.call('restoreBackup',{file_id:id,confirmation},{skipQueue:true});Utils.toast(out.message||'Backup berhasil dipulihkan','success');await Store.load({force:true});await load(1)}catch(e){Utils.toast(e.message,'error')}}
  function bind(){const btn=Utils.q('#runDataBackup');if(btn)btn.onclick=create;if(!API.isDemo()&&!state.loaded&&!state.loading)load(1);else if(state.loaded)render()}
  return {html,bind,load,state:()=>({...state})};
})();

const Settings = (() => {
  const TAB_KEY='mwg_settings_tab_v2',INTEGRATION_CACHE_KEY='mwg_integration_status_v1',LISTENING_PREF_KEY='mwg_listening_prefs_v1';
  let activeTab=localStorage.getItem(TAB_KEY)||'general',integrationState=(()=>{try{return JSON.parse(localStorage.getItem(INTEGRATION_CACHE_KEY)||'{}')}catch{return {}}})(),integrationBusy=false,systemSettingsBusy=false,systemSettingsLoaded=false;
  let gsProbe={state:'idle',version:'',message:'',time:'',capabilities:0,error:''};
  const validTabs=['general','integrations','ai','data','advanced'];if(!validTabs.includes(activeTab))activeTab='general';
  const gsInitialVersion=()=>API.isDemo()?'Demo':String(Store.apiInfo?.version||'');
  const listeningDefaults={view:'digest',timeframe:'all',evidence:'all',confidence:'all',sort:'digest'};
  function listeningPrefs(){try{return {...listeningDefaults,...JSON.parse(localStorage.getItem(LISTENING_PREF_KEY)||'{}')}}catch{return {...listeningDefaults}}}
  function saveListeningPrefs(p){const clean={...listeningDefaults,...p};localStorage.setItem(LISTENING_PREF_KEY,JSON.stringify(clean));return clean}
  function gsMatchLabel(version){if(API.isDemo())return {text:'Demo Lokal',cls:'badge-blue'};if(!version)return {text:'Belum diperiksa',cls:'badge-orange'};if(String(version)===String(APP_VERSION))return {text:'Sinkron',cls:'badge-green'};return {text:'Versi berbeda',cls:'badge-orange'}}
  function renderGsProbe(){const value=Utils.q('#gsVersionValue'),meta=Utils.q('#gsVersionMeta'),badge=Utils.q('#gsVersionMatch'),btn=Utils.q('#detectGsVersion');if(!value)return;const version=gsProbe.version||gsInitialVersion();if(gsProbe.state==='loading'){value.textContent='Mendeteksi...';if(meta)meta.textContent='Menghubungi deployment Google Apps Script aktif...';if(badge){badge.className='badge badge-blue';badge.textContent='Memeriksa'}if(btn){btn.disabled=true;btn.textContent='Mendeteksi...'}return}if(gsProbe.state==='error'){value.textContent='Tidak terbaca';if(meta)meta.textContent=gsProbe.error||'Endpoint GS tidak dapat dihubungi.';if(badge){badge.className='badge badge-red';badge.textContent='Koneksi gagal'}if(btn){btn.disabled=false;btn.textContent='↻ Deteksi Ulang Versi GS'}return}const match=gsMatchLabel(version);value.textContent=version?(version==='Demo'?'Demo':'v'+version):'Belum diperiksa';if(meta){const parts=[];if(gsProbe.time)parts.push('Diperiksa '+Utils.formatDateTime(gsProbe.time));if(gsProbe.capabilities)parts.push(gsProbe.capabilities+' capability');if(gsProbe.message)parts.push(gsProbe.message);meta.textContent=parts.join(' • ')||'Gunakan tombol deteksi jika perlu memastikan versi deployment.'}if(badge){badge.className='badge '+match.cls;badge.textContent=match.text}if(btn){btn.disabled=false;btn.textContent='↻ Deteksi Ulang Versi GS'}}
  async function detectGsVersion(showToast=false){if(API.isDemo()){gsProbe={state:'ok',version:'Demo',message:'Mode demo lokal',time:Utils.isoNow(),capabilities:0,error:''};renderGsProbe();return gsProbe}gsProbe={...gsProbe,state:'loading',error:''};renderGsProbe();try{const h=await API.probeHealth(),version=String(h?.version||'').trim();if(!version)throw new Error('Endpoint health tidak mengembalikan nomor versi GS.');Store.apiInfo={...(Store.apiInfo||{}),...h,version,capabilities:Array.isArray(h.capabilities)?h.capabilities:(Store.apiInfo?.capabilities||[])};Store.persistCache?.().catch(()=>{});gsProbe={state:'ok',version,message:String(h?.message||'Google Apps Script API aktif'),time:String(h?.time||Utils.isoNow()),capabilities:Array.isArray(h?.capabilities)?h.capabilities.length:0,error:''};renderGsProbe();if(showToast){const match=version===APP_VERSION;Utils.toast(`GS v${version} terdeteksi${match?' • sinkron dengan aplikasi':' • aplikasi v'+APP_VERSION}`,match?'success':'warning')}return gsProbe}catch(err){gsProbe={state:'error',version:'',message:'',time:Utils.isoNow(),capabilities:0,error:String(err?.message||err)};renderGsProbe();if(showToast)Utils.toast('Versi GS tidak dapat dideteksi: '+gsProbe.error,'error');return gsProbe}}
  function chip(label,status,text){return `<div class="settings-health-chip"><span>${Utils.esc(label)}</span><strong><i class="settings-dot ${status}"></i>${Utils.esc(text)}</strong></div>`}
  function integrationHealth(){const st=integrationState||{},checks=[st.core,st.spreadsheet,st.drive_html,st.backup,st.internal_calendar,st.social_listening,st.whatsapp_gateway,st.gemini].filter(Boolean),bad=checks.filter(x=>x.status==='error').length,warn=checks.filter(x=>x.status!=='error'&&x.ok!==true).length;return {total:checks.length,bad,warn,label:bad?'Bermasalah':warn?'Perlu perhatian':'Normal',cls:bad?'warn':warn?'warn':'ok'}}
  function effectiveGemini(){
    const local=Store.systemSettings?.gemini_ai||{};
    const remote=integrationState?.gemini||{};
    const configured=remote.configured===true||local.configured===true;
    return {
      enabled:configured?(remote.enabled!==false&&local.enabled!==false):!!(remote.enabled||local.enabled),
      configured,
      model:String(remote.model||local.model||'gemini-3.1-flash-lite'),
      auto_analyze:local.auto_analyze!==false,
      key_hint:String(remote.key_hint||local.key_hint||'')
    };
  }
  async function ensureSystemSettings(force=false){
    if(API.isDemo())return Store.systemSettings||{};
    if(systemSettingsBusy)return Store.systemSettings||{};
    if(systemSettingsLoaded&&!force)return Store.systemSettings||{};
    systemSettingsBusy=true;
    try{
      const out=await API.call('getSystemSettings',{}, {skipQueue:true});
      if(out&&typeof out==='object'){
        Store.systemSettings={...(Store.systemSettings||{}),...out};
        systemSettingsLoaded=true;
        const g=Store.systemSettings?.gemini_ai;
        if(g){
          integrationState=integrationState||{};
          integrationState.gemini={...(integrationState.gemini||{}),ok:!!g.configured,status:g.configured?'ok':'not_configured',configured:!!g.configured,enabled:!!g.enabled,model:g.model||'',key_hint:g.key_hint||'',message:g.configured?'API key tersimpan':'API key belum dikonfigurasi'};
          integrationState._cached_at=Date.now();
          try{localStorage.setItem(INTEGRATION_CACHE_KEY,JSON.stringify(integrationState))}catch(_){}
        }
        Store.persistCache?.().catch(()=>{});
        if(location.hash==='#settings')App.navigate('settings',false);
      }
      return Store.systemSettings||{};
    }catch(err){
      if(force)Utils.toast('Status pengaturan gagal diperbarui: '+err.message,'warning');
      return Store.systemSettings||{};
    }finally{
      systemSettingsBusy=false;
    }
  }
  function overviewHtml(){const health=integrationHealth(),core=integrationState?.core?.ok===true||Store.apiInfo?.version?'ok':(API.isDemo()?'ok':'warn'),wa=integrationState?.whatsapp_gateway?.paired?'ok':'warn',g=effectiveGemini(),gem=g.configured?'ok':'warn',backup=integrationState?.backup?.ok===true?'ok':'warn';return `<div class="settings-overview">${chip('System Health',health.cls,health.total?`${health.label} • ${health.total} layanan`:'Belum diperiksa')}${chip('Core API',core,API.isDemo()?'Demo Lokal':(integrationState?.core?.version?'GS v'+integrationState.core.version:(Store.apiInfo?.version?'GS v'+Store.apiInfo.version:'Belum dicek')))}${chip('WhatsApp',wa,integrationState?.whatsapp_gateway?.paired?'Terhubung':'Belum diperiksa')}${chip('Gemini',gem,g.configured?'Aktif':'Belum dikonfigurasi')}${chip('Backup',backup,integrationState?.backup?.last_backup_at?'Terakhir '+Utils.formatDateTime(integrationState.backup.last_backup_at):'Belum diperiksa')}</div>`}
  function geminiHtml(){const g=effectiveGemini(),status=g.configured?(g.enabled?'Aktif':'Key tersimpan'):(systemSettingsBusy?'Memeriksa status...':'Belum dikonfigurasi'),cls=g.configured?'ok':(systemSettingsBusy?'warn':'off');return `<div class="card card-pad"><div class="section-row"><div class="section-title"><h3>Gemini AI</h3><p>Dipakai untuk Hot Issue, AI Studio, dan analisis mendalam. Key disimpan aman di Script Properties.</p></div><span class="gemini-settings-status ${cls}">${status}${g.key_hint?' • '+Utils.esc(g.key_hint):''}</span></div><form id="geminiSettingsForm"><div class="form-grid"><div class="form-group"><label>Status</label><div class="input" style="display:flex;align-items:center;min-height:42px"><strong>${g.configured?'Aktif otomatis':(systemSettingsBusy?'Memeriksa status Gemini...':'Belum dikonfigurasi')}</strong></div><input type="hidden" name="enabled" value="true"><div class="file-note">${g.configured?'API key terdeteksi di Script Properties.':'Status diambil langsung dari backend; key tidak pernah dikirim kembali ke HTML.'}</div></div><div class="form-group"><label>Analisis otomatis saat simpan</label><select class="select" name="auto_analyze"><option value="true" ${g.auto_analyze!==false?'selected':''}>Aktif</option><option value="false" ${g.auto_analyze===false?'selected':''}>Manual</option></select></div><div class="form-group"><label>Model Gemini</label><input class="input" name="model" list="geminiModelOptions" value="${Utils.esc(g.model||'gemini-3.1-flash-lite')}"><datalist id="geminiModelOptions"><option value="gemini-3.1-flash-lite"><option value="gemini-3.5-flash-lite"><option value="gemini-3.5-flash"><option value="gemini-3.6-flash"><option value="gemini-3.7-flash"></datalist></div><div class="form-group"><label>API Key Gemini</label><input class="input" type="password" name="api_key" autocomplete="new-password" placeholder="${g.configured?'Kosongkan jika tidak mengubah key':'Tempel API key'}"><div class="file-note">Key lama tidak pernah dikirim kembali ke HTML.</div></div><div class="form-group"><label>Hapus API Key</label><select class="select" name="remove_api_key"><option value="false">Jangan hapus</option><option value="true">Hapus key tersimpan</option></select></div></div><div class="actions" style="margin-top:16px"><button class="btn btn-primary" type="submit">Simpan Gemini</button><button class="btn btn-soft" type="button" id="testGemini">Tes Koneksi Cepat</button><button class="btn" type="button" id="refreshGeminiStatus">↻ Refresh Status</button></div></form></div>`}
  function appStatusHtml(){return `<div class="card card-pad"><div class="section-title"><h3>Status Aplikasi</h3><p>Status workspace dan cache yang sudah tersedia tanpa melakukan request tambahan.</p></div><table style="margin-top:18px;min-width:0"><tr><td>Versi Aplikasi</td><td><strong>v${APP_VERSION}</strong><div class="cell-sub">Build ${APP_BUILD}</div></td></tr><tr><td>Mode</td><td><strong>${API.isDemo()?'Demo Lokal':'Google Spreadsheet'}</strong></td></tr><tr><td>User</td><td>${Utils.esc(Auth.session.user.nama)} • ${Utils.esc(Auth.session.user.role)}</td></tr><tr><td>Brief / Tugas / Hot Issue</td><td>${Store.briefs.length} / ${Store.tasks.length} / ${Store.hotIssues.length}</td></tr><tr><td>Sumber tampilan awal</td><td><strong>${Store.fromCache?'Cache perangkat':'Server terbaru'}</strong><div class="cell-sub">Sinkron terakhir ${Store.lastSyncAt?Utils.formatDateTime(Store.lastSyncAt):'-'}</div></td></tr><tr><td>Status Sinkronisasi</td><td><strong>${BackgroundSyncManager.state().done}/${BackgroundSyncManager.state().total} modul</strong><div class="cell-sub">IndexedDB → true delta → patch record berubah.</div></td></tr></table></div>`}
  function connectionHtml(){return `<div class="card card-pad"><div class="section-title"><h3>Core API & Konfigurasi Pusat</h3><p>Konfigurasi teknis. Ubah hanya jika deployment atau endpoint memang berubah.</p></div><div style="margin-top:18px"><div class="form-group"><label>Web App URL aktif (/exec)</label><input class="input" type="url" value="${Utils.esc(Config.data.apiUrl)}" readonly><div class="file-note">Sumber: ${Utils.esc(Config.remoteInfo().source)}${Config.remoteInfo().configVersion?' • config '+Utils.esc(Config.remoteInfo().configVersion):''}</div></div><div class="actions" style="margin-top:14px"><button class="btn btn-primary" type="button" id="reloadCentralConfig">↻ Muat Ulang Config</button><button class="btn" type="button" id="detectGsVersion">↻ Deteksi Versi GS</button></div><div class="settings-inline-note" style="margin-top:14px"><strong id="gsVersionValue">${API.isDemo()?'Demo':(Store.apiInfo?.version?'v'+Utils.esc(Store.apiInfo.version):'Belum diperiksa')}</strong> <span id="gsVersionMatch" class="badge ${API.isDemo()?'badge-blue':(Store.apiInfo?.version===APP_VERSION?'badge-green':'badge-orange')}">${API.isDemo()?'Demo Lokal':(Store.apiInfo?.version?(Store.apiInfo.version===APP_VERSION?'Sinkron':'Versi berbeda'):'Belum diperiksa')}</span><div id="gsVersionMeta" class="cell-sub" style="margin-top:6px">Deteksi dilakukan hanya saat diminta agar Pengaturan tetap ringan.</div></div></div></div>`}
  function briefDefaultsHtml(){const cfg=Store.systemSettings?.brief_defaults||{},equipment=Array.isArray(cfg.equipment)&&cfg.equipment.length?cfg.equipment:['Kamera','Tripod','Wireless Mic','Gimbal','Lighting','Smartphone','Powerbank','Laptop'],selected=Array.isArray(cfg.default_selected)?cfg.default_selected:equipment.slice(0,3);return `<div class="settings-subcard"><h4>Default Brief & Produksi</h4><p>Kelola master peralatan tanpa mengubah kode. Brief lama tidak ikut berubah ketika default diperbarui.</p><form id="briefDefaultsForm"><div class="settings-pref-grid"><div class="form-group"><label>Daftar Peralatan</label><textarea class="textarea" name="equipment" rows="7" placeholder="Satu item per baris">${Utils.esc(equipment.join('\n'))}</textarea><div class="file-note">Satu per baris. Bisa ditambah/hapus kapan saja.</div></div><div class="form-group"><label>Terpilih otomatis saat Brief baru</label><textarea class="textarea" name="default_selected" rows="7" placeholder="Satu item per baris">${Utils.esc(selected.join('\n'))}</textarea><div class="file-note">Hanya berlaku untuk Brief baru.</div></div></div><div class="actions" style="margin-top:14px"><button class="btn btn-primary" type="submit">Simpan Default Brief</button></div></form></div>`}
  function generalHtml(){return `<div class="settings-panel-stack">${Theme.settingsHtml()}${Auth.has('settings.edit')?briefDefaultsHtml():''}<div class="card card-pad"><div class="section-title"><h3>Instalasi PWA & Kalender Publik</h3><p>Pasang aplikasi di perangkat atau bagikan kalender publik.</p></div><div style="margin-top:16px">${PWA.statusHtml()}</div><div class="actions" style="margin-top:15px"><button class="btn btn-primary browser-only" type="button" data-pwa-install>📲 Instal Aplikasi</button><button class="btn" type="button" data-pwa-install>Lihat Panduan</button></div><div class="code-note" style="margin-top:14px">${Utils.esc(location.href.split('#')[0]+'#public')}</div></div></div>`}
  function connectorCard(icon,title,subtitle,stateCls,stateText,meta,actions){return `<div class="connector-card"><div class="connector-head"><div class="connector-title"><div class="connector-icon">${icon}</div><div><strong>${Utils.esc(title)}</strong><span>${Utils.esc(subtitle)}</span></div></div><span class="connector-state ${stateCls}">${Utils.esc(stateText)}</span></div><div class="connector-meta">${meta.map(([k,v])=>`<div><span>${Utils.esc(k)}</span><strong>${Utils.esc(String(v??'-'))}</strong></div>`).join('')}</div><div class="connector-actions">${actions}</div></div>`}
  function integrationsHtml(){const st=integrationState||{},sl=st.social_listening||{},wa=st.whatsapp_gateway||{},lp=listeningPrefs(),checked=st.checked_at?Utils.formatDateTime(st.checked_at):'Belum';const status=(x,configured=true)=>x?.ok===true?'ok':(configured?'warn':'off'),label=(x,configured=true)=>x?.ok===true?'Normal':(!configured?'Belum dikonfigurasi':(x?.message||'Perlu perhatian'));return `<div class="settings-panel-stack"><div class="integration-refresh"><div><h3 style="margin:0;font-size:16px">Monitoring Sistem & Integrasi</h3><p>Semua koneksi penting ditampilkan dari cache lebih dulu. Pemeriksaan nyata berjalan on-demand agar aplikasi tetap cepat.</p></div><button class="btn btn-primary" type="button" id="refreshIntegrationStatus">↻ Cek Semua Integrasi</button></div><div class="settings-connector-grid">
    ${connectorCard('🧠','Core API','Google Apps Script',status(st.core),label(st.core),[['Versi',st.core?.version||Store.apiInfo?.version||'-'],['Latency',(st.core?.latency_ms??'-')+(st.core?.latency_ms!=null?' ms':'')],['Terakhir sukses',st.core?.last_success?Utils.formatDateTime(st.core.last_success):checked],['Status',st.core?.message||'Endpoint utama']],``)}
    ${connectorCard('📊','Google Spreadsheet','Database utama',status(st.spreadsheet),label(st.spreadsheet),[['Spreadsheet',st.spreadsheet?.name||'-'],['ID',st.spreadsheet?.id_hint||'-'],['Akses',st.spreadsheet?.access||'-'],['Terakhir cek',checked]],``)}
    ${connectorCard('📁','Google Drive • HTML','Penyimpanan HTML Analisis',status(st.drive_html),label(st.drive_html),[['Folder',st.drive_html?.folder||'-'],['Akses',st.drive_html?.access||'-'],['Mode','GZIP / Drive'],['Terakhir cek',checked]],``)}
    ${connectorCard('🗄️','Backup Database','Google Drive backup',status(st.backup),label(st.backup),[['Backup terakhir',st.backup?.last_backup_at?Utils.formatDateTime(st.backup.last_backup_at):'-'],['Total',st.backup?.total??'-'],['Retensi',(st.backup?.retention_days??30)+' hari'],['Otomatis',st.backup?.enabled?'Aktif':'Nonaktif']],`<button class="btn btn-sm btn-soft" type="button" id="openBackupSettings">Lihat Backup</button>`)}
    ${connectorCard('📅','Kalender Aplikasi','BRIEF + TUGAS',status(st.internal_calendar),label(st.internal_calendar),[['Sumber','Spreadsheet internal'],['Brief sheet',st.internal_calendar?.brief_sheet||'-'],['Tugas sheet',st.internal_calendar?.task_sheet||'-'],['Google Calendar',st.google_calendar?.configured?'Terintegrasi':'Belum diintegrasikan']],``)}
    ${connectorCard('📻','Social Listening','Spreadsheet terpisah • lazy-load',status(sl,sl.configured||!!Config.data.listeningApiUrl),label(sl,sl.configured||!!Config.data.listeningApiUrl),[['Mode',sl.mode||'Direct Spreadsheet'],['Endpoint',Config.data.listeningApiUrl?'Aktif':'Belum ada'],['Spreadsheet',sl.spreadsheet_hint||'-'],['Terakhir cek',checked]],`<button class="btn btn-sm" id="testListeningConnector">Tes Koneksi</button><button class="btn btn-sm btn-soft" type="button" data-settings-focus="listeningPrefs">Atur Tampilan</button>`)}
    ${connectorCard('💬','WhatsApp Gateway','Fonnte Gateway terpisah',wa.paired?'ok':'warn',wa.paired?'Terhubung':'Belum terhubung',[['Bridge',wa.bridge_version||'-'],['Core API',wa.api_version||APP_VERSION],['Paired',wa.paired?'Ya':'Tidak'],['Gateway',wa.gateway_id||'Server-side']],`<button class="btn btn-sm" id="checkWaBridge">Periksa Bridge</button>`)}
    ${connectorCard('✨','Gemini AI','AI utama',status(st.gemini,st.gemini?.configured),label(st.gemini,st.gemini?.configured),[['Model',st.gemini?.model||Store.systemSettings?.gemini_ai?.model||'-'],['Configured',st.gemini?.configured?'Ya':'Tidak'],['Key',st.gemini?.key_hint||'-'],['Terakhir cek',checked]],`<button class="btn btn-sm btn-soft" type="button" data-settings-focus="geminiSettingsForm">Buka Pengaturan AI</button>`)}
    ${connectorCard('⚡','Sinkronisasi Perangkat','Cache + delta sync',BackgroundSyncManager.state().done>=BackgroundSyncManager.state().total?'ok':'warn',BackgroundSyncManager.state().done>=BackgroundSyncManager.state().total?'Normal':'Sedang sinkron',[['Modul',`${BackgroundSyncManager.state().done}/${BackgroundSyncManager.state().total}`],['Revision',Store.revision||'-'],['Sinkron terakhir',Store.lastSyncAt?Utils.formatDateTime(Store.lastSyncAt):'-'],['Cache',Store.fromCache?'Aktif':'Server terbaru']],``)}
    ${connectorCard('🔐','Sesi & Akses','Autentikasi pengguna',Auth.session?.user?'ok':'warn',Auth.session?.user?'Aktif':'Tidak aktif',[['Pengguna',Auth.session?.user?.nama||'-'],['Role',Auth.session?.user?.role||'-'],['Permission',Auth.session?.user?.permissions?.length??'-'],['Mode sesi',Auth.session?'Persisten sampai logout':'-']],``)}
    ${connectorCard('📲','PWA / Service Worker','Aplikasi terpasang & cache shell',('serviceWorker' in navigator&&navigator.serviceWorker.controller)?'ok':(('serviceWorker' in navigator)?'warn':'off'),('serviceWorker' in navigator&&navigator.serviceWorker.controller)?'Aktif':(('serviceWorker' in navigator)?'Belum mengontrol halaman':'Tidak didukung'),[['Dukungan','serviceWorker' in navigator?'Ya':'Tidak'],['Controller',navigator.serviceWorker?.controller?'Aktif':'Belum'],['Mode PWA',window.matchMedia?.('(display-mode: standalone)')?.matches?'Standalone':'Browser'],['Cache shell','Network-first']],``)}
    ${connectorCard('⚙️','Groq / AI Eksternal','Dikelola Fonnte Gateway',st.groq?.status==='error'?'warn':'off',st.groq?.managed_external?'Dikelola eksternal':'Belum diperiksa',[['Provider',st.groq?.provider||'Fonnte Gateway'],['Mode','Gateway eksternal'],['Status',st.groq?.message||'Tidak diuji dari CMS'],['Keamanan','Secret server-side']],``)}
    </div><div class="settings-subcard" id="listeningPrefs"><h4>Preferensi Tampilan Social Listening</h4><p>Preferensi ini hanya mengatur tampilan di perangkat ini; tidak menjalankan collector atau clustering.</p><form id="listeningPrefsForm"><div class="settings-pref-grid"><div class="form-group"><label>Tampilan default</label><select class="select" name="view"><option value="digest" ${lp.view==='digest'?'selected':''}>Sugesti Harian</option><option value="active" ${lp.view==='active'?'selected':''}>3 Hari Aktif</option><option value="priority" ${lp.view==='priority'?'selected':''}>Prioritas Tinggi</option></select></div><div class="form-group"><label>Periode default</label><select class="select" name="timeframe"><option value="all" ${lp.timeframe==='all'?'selected':''}>Semua Waktu</option><option value="0" ${lp.timeframe==='0'?'selected':''}>Hari Ini</option><option value="3" ${lp.timeframe==='3'?'selected':''}>3 Hari</option><option value="7" ${lp.timeframe==='7'?'selected':''}>7 Hari</option></select></div><div class="form-group"><label>Bukti minimum</label><select class="select" name="evidence"><option value="all" ${lp.evidence==='all'?'selected':''}>Semua</option><option value="2" ${lp.evidence==='2'?'selected':''}>≥2 sumber</option><option value="3" ${lp.evidence==='3'?'selected':''}>≥3 sumber</option></select></div><div class="form-group"><label>Confidence default</label><select class="select" name="confidence"><option value="all" ${lp.confidence==='all'?'selected':''}>Semua</option><option value="high" ${lp.confidence==='high'?'selected':''}>Tinggi ≥80%</option><option value="medium" ${lp.confidence==='medium'?'selected':''}>Sedang 60–79%</option></select></div><div class="form-group"><label>Urutan default</label><select class="select" name="sort"><option value="digest" ${lp.sort==='digest'?'selected':''}>Rekomendasi / Score</option><option value="latest" ${lp.sort==='latest'?'selected':''}>Terbaru</option><option value="confidence" ${lp.sort==='confidence'?'selected':''}>Confidence tertinggi</option><option value="sources" ${lp.sort==='sources'?'selected':''}>Sumber terbanyak</option></select></div></div><div class="actions" style="margin-top:14px"><button class="btn btn-primary" type="submit">Simpan Preferensi</button><button class="btn" type="button" id="resetListeningPrefs">Reset</button></div></form></div></div>`}
  function aiHtml(){return `<div class="settings-panel-stack">${Auth.has('settings.edit')?geminiHtml():''}<div class="connector-card"><div class="connector-head"><div class="connector-title"><div class="connector-icon">⚡</div><div><strong>Groq AI</strong><span>Router cepat untuk WhatsApp Gateway</span></div></div><span class="connector-state">Gateway eksternal</span></div><div class="connector-meta"><div><span>Pengelolaan</span><strong>Fonnte Gateway</strong></div><div><span>API Key</span><strong>Tidak diekspos ke HTML</strong></div><div><span>Fast path</span><strong>Command sederhana tanpa AI</strong></div><div><span>Fallback</span><strong>Diatur pada Gateway</strong></div></div><div class="settings-inline-note">Untuk keamanan dan performa, token Fonnte/Groq tetap berada di project Gateway terpisah dan tidak ditarik ke aplikasi utama.</div></div></div>`}
  function dataHtml(){return `<div class="settings-panel-stack">${appStatusHtml()}<div class="grid grid-2"><div class="card card-pad"><div class="section-title"><h3>Mode Ultra Fast</h3><p>Jalur utama aplikasi tetap local-first dan delta-sync.</p></div><div class="backup-status"><div class="backup-status-line"><span>CRUD utama</span><strong>Optimistic + idempotent</strong></div><div class="backup-status-line"><span>Background Loader</span><strong>Cache → delta → idle</strong></div><div class="backup-status-line"><span>Detail Brief/Kalender</span><strong>Cache lokal instan</strong></div></div></div><div class="card card-pad"><div class="section-title"><h3>Cache & Sinkronisasi</h3><p>Status runtime perangkat ini.</p></div><div class="backup-status"><div class="backup-status-line"><span>Cache awal</span><strong>${Store.fromCache?'Aktif':'Server terbaru'}</strong></div><div class="backup-status-line"><span>Revision</span><strong>${Utils.esc(String(Store.revision||'-'))}</strong></div><div class="backup-status-line"><span>Sinkron terakhir</span><strong>${Store.lastSyncAt?Utils.formatDateTime(Store.lastSyncAt):'-'}</strong></div></div></div></div>${Auth.has('settings.edit')?BackupSettings.html():''}</div>`}
  function advancedHtml(){return `<div class="settings-panel-stack">${connectionHtml()}${Auth.has('insight.manage')?InsightTracker.settingsHtml():''}<div class="settings-inline-note"><strong>⚠️ Lanjutan</strong><br>Bagian ini untuk SUPERADMIN/teknis. Perubahan deployment, config pusat, atau scoring sebaiknya dilakukan hanya ketika memang dibutuhkan.</div></div>`}
  function tabButton(id,icon,label){return `<button class="settings-tab ${activeTab===id?'active':''} ${id==='advanced'?'settings-tab-danger':''}" type="button" data-settings-tab="${id}">${icon} ${label}</button>`}
  function panel(id,html){return `<section class="settings-panel ${activeTab===id?'active':''}" data-settings-panel="${id}">${html}</section>`}
  function page(){return `<div class="settings-center">${overviewHtml()}<div class="settings-tabs">${tabButton('general','⚙','Umum')}${tabButton('integrations','🔌','Integrasi')}${tabButton('ai','✨','AI')}${tabButton('data','💾','Data & Sinkronisasi')}${tabButton('advanced','⚠','Lanjutan')}</div>${panel('general',generalHtml())}${panel('integrations',integrationsHtml())}${panel('ai',aiHtml())}${panel('data',dataHtml())}${panel('advanced',advancedHtml())}</div>`}
  function activateTab(tab){if(!validTabs.includes(tab))tab='general';activeTab=tab;localStorage.setItem(TAB_KEY,tab);Utils.qa('[data-settings-tab]').forEach(b=>b.classList.toggle('active',b.dataset.settingsTab===tab));Utils.qa('[data-settings-panel]').forEach(p=>p.classList.toggle('active',p.dataset.settingsPanel===tab));if(tab==='integrations')ensureIntegrationStatus(false).catch(()=>{});if(tab==='ai')ensureSystemSettings(false).catch(()=>{});if(tab==='data')BackupSettings.bind();if(tab==='advanced'){renderGsProbe();InsightTracker.bindSettings()}}
  async function ensureIntegrationStatus(force=false){const age=Date.now()-Number(integrationState?._cached_at||0);if(integrationBusy||(!force&&integrationState?.loaded&&age<120000))return integrationState;integrationBusy=true;try{const out=await API.call('getIntegrationStatus',{}, {skipQueue:true});integrationState={...out,loaded:true,checked_at:out.checked_at||Utils.isoNow(),_cached_at:Date.now()};localStorage.setItem(INTEGRATION_CACHE_KEY,JSON.stringify(integrationState));if(activeTab==='integrations')App.navigate('settings',false);return integrationState}catch(e){if(force)Utils.toast('Status integrasi gagal: '+e.message,'error');return integrationState}finally{integrationBusy=false}}
  function bind(){Utils.qa('[data-settings-tab]').forEach(btn=>btn.onclick=()=>activateTab(btn.dataset.settingsTab));Utils.qa('[data-settings-focus]').forEach(btn=>btn.onclick=()=>Utils.q('#'+btn.dataset.settingsFocus)?.scrollIntoView({behavior:'smooth',block:'center'}));const openBackup=Utils.q('#openBackupSettings');if(openBackup)openBackup.onclick=()=>{activateTab('data');setTimeout(()=>Utils.q('#backupManagerList')?.scrollIntoView({behavior:'smooth',block:'center'}),60)};Theme.bindSettings();const central=Utils.q('#reloadCentralConfig');if(central)central.onclick=async()=>{if(central.disabled)return;const old=central.textContent;central.disabled=true;central.textContent='Memuat konfigurasi...';try{const before=Config.data.apiUrl,out=await Config.loadRemote(true);if(!out.ok)throw new Error(out.error||'Konfigurasi pusat gagal dimuat');Utils.toast(before===Config.data.apiUrl?'Konfigurasi pusat sudah terbaru':'URL API pusat diperbarui. Memuat ulang aplikasi...','success');setTimeout(()=>location.reload(),before===Config.data.apiUrl?500:700)}catch(err){Utils.toast(err.message,'error');central.disabled=false;central.textContent=old}};const detect=Utils.q('#detectGsVersion');if(detect)detect.onclick=()=>detectGsVersion(true);renderGsProbe();const refresh=Utils.q('#refreshIntegrationStatus');if(refresh)refresh.onclick=()=>ensureIntegrationStatus(true);const wa=Utils.q('#checkWaBridge');if(wa)wa.onclick=()=>ensureIntegrationStatus(true);const testSl=Utils.q('#testListeningConnector');if(testSl)testSl.onclick=async()=>{const old=testSl.textContent;testSl.disabled=true;testSl.textContent='Menguji...';try{const base=String(Config.data.listeningApiUrl||'').trim();if(!base)throw new Error('Listening API belum dikonfigurasi.');const out=await API.call('listeningProxy',{listening_url:base,action:'status',payload:{}},{skipQueue:true});Utils.toast(`Social Listening terhubung • ${out.clusters||0} cluster • ${out.digest||0} digest`,'success')}catch(e){Utils.toast('Tes Listening gagal: '+e.message,'error')}finally{testSl.disabled=false;testSl.textContent=old}};const pf=Utils.q('#listeningPrefsForm');if(pf)pf.onsubmit=e=>{e.preventDefault();const d=Utils.formData(pf),prefs=saveListeningPrefs({view:d.view,timeframe:d.timeframe,evidence:d.evidence,confidence:d.confidence,sort:d.sort});if(typeof SocialListening!=='undefined'&&SocialListening.applyPreferences)SocialListening.applyPreferences(prefs);Utils.toast('Preferensi Social Listening disimpan di perangkat ini','success')};const reset=Utils.q('#resetListeningPrefs');if(reset)reset.onclick=()=>{localStorage.removeItem(LISTENING_PREF_KEY);Utils.toast('Preferensi Social Listening direset','success');App.navigate('settings',false)};const bdf=Utils.q('#briefDefaultsForm');if(bdf)bdf.onsubmit=async e=>{e.preventDefault();const d=Utils.formData(bdf),clean=v=>[...new Set(String(v||'').split(/\r?\n|,/).map(x=>x.trim()).filter(Boolean))],equipment=clean(d.equipment),defaultSelected=clean(d.default_selected).filter(x=>equipment.includes(x));if(!equipment.length){Utils.toast('Daftar peralatan minimal satu item.','error');return}const settings={equipment,default_selected:defaultSelected};const btn=bdf.querySelector('button[type="submit"]');btn.disabled=true;try{await API.call('saveSystemSettings',{key:'brief_defaults',settings},{skipQueue:true});Store.systemSettings=Store.systemSettings||{};Store.systemSettings.brief_defaults=settings;Store.persistCache?.().catch(()=>{});Utils.toast('Default peralatan Brief tersimpan','success')}catch(err){Utils.toast(err.message,'error')}finally{btn.disabled=false}};const gf=Utils.q('#geminiSettingsForm');if(gf)gf.onsubmit=async e=>{e.preventDefault();const d=Utils.formData(gf),btn=gf.querySelector('button[type="submit"]');if(btn.disabled)return;btn.disabled=true;try{const out=await API.call('saveGeminiSettings',{enabled:d.enabled==='true',auto_analyze:d.auto_analyze==='true',model:d.model.trim(),api_key:d.api_key.trim(),remove_api_key:d.remove_api_key==='true'},{skipQueue:true});Store.systemSettings=Store.systemSettings||{};Store.systemSettings.gemini_ai=out;systemSettingsLoaded=true;integrationState=integrationState||{};integrationState.gemini={...(integrationState.gemini||{}),ok:!!out.configured,status:out.configured?'ok':'not_configured',configured:!!out.configured,enabled:!!out.enabled,model:out.model||'',key_hint:out.key_hint||'',message:out.configured?'API key tersimpan':'API key belum dikonfigurasi'};integrationState._cached_at=Date.now();try{localStorage.setItem(INTEGRATION_CACHE_KEY,JSON.stringify(integrationState))}catch(_){}Store.persistCache?.().catch(()=>{});Utils.toast(out.configured?'Pengaturan Gemini tersimpan • API key terdeteksi':'Pengaturan Gemini tersimpan • API key belum ada',out.configured?'success':'warning');App.navigate('settings',false)}catch(err){Utils.toast(err.message,'error')}finally{btn.disabled=false}};const refreshGem=Utils.q('#refreshGeminiStatus');if(refreshGem)refreshGem.onclick=async()=>{if(refreshGem.disabled)return;refreshGem.disabled=true;const old=refreshGem.textContent;refreshGem.textContent='Memeriksa...';try{systemSettingsLoaded=false;await ensureSystemSettings(true);const g=effectiveGemini();Utils.toast(g.configured?`Gemini aktif${g.key_hint?' • '+g.key_hint:''}`:'API key Gemini belum terdeteksi di Script Properties',g.configured?'success':'warning')}finally{refreshGem.disabled=false;refreshGem.textContent=old}};const test=Utils.q('#testGemini');if(test)test.onclick=async()=>{if(test.disabled)return;test.disabled=true;const old=test.textContent;test.textContent='Menguji...';let timer;try{const d=gf?Utils.formData(gf):{};const request=API.call('testGeminiConnection',{model:d.model||effectiveGemini().model||'gemini-3.1-flash-lite',api_key:d.api_key||''},{skipQueue:true});const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Tes melebihi 12 detik. UI dilepas; koneksi Apps Script/Gemini sedang lambat.')),12000)});const out=await Promise.race([request,timeout]);Utils.toast(out.message||`Gemini ${out.model||''} terhubung`,'success');systemSettingsLoaded=false;ensureSystemSettings(true).catch(()=>{})}catch(err){Utils.toast('Tes Gemini: '+err.message,/melebihi 12 detik/i.test(err.message)?'warning':'error')}finally{clearTimeout(timer);test.disabled=false;test.textContent=old}};if(activeTab==='ai')ensureSystemSettings(false).catch(()=>{});if(activeTab==='data')BackupSettings.bind();if(activeTab==='advanced')InsightTracker.bindSettings();if(activeTab==='integrations')ensureIntegrationStatus(false).catch(()=>{})}
  return {page,bind,detectGsVersion,listeningPrefs,saveListeningPrefs};
})();

/* ================================================================
   APP / ROUTER MODULE
================================================================ */

const SocialListening = (() => {
  let rows=[],digestRows=[],executive=null,loaded=false,busy=false,lastError='',lastRefreshAt=0;
  const initialPrefs=Settings.listeningPrefs();
  let view=initialPrefs.view||'digest',category='all',sentiment='all',evidence=initialPrefs.evidence||'all',confidence=initialPrefs.confidence||'all',timeframe=initialPrefs.timeframe||'all',sort=initialPrefs.sort||'digest',query='',advancedOpen=false;
  function endpoint(){return String(Config.data.listeningApiUrl||'').trim()}
  async function ensureEndpoint(){let base=endpoint();if(base)return base;await Config.loadRemote(true).catch(()=>null);base=endpoint();if(!base)throw new Error('Listening API belum terbaca dari config.json. Klik Refresh untuk mencoba ulang.');return base}
  async function call(action,payload={}){const base=await ensureEndpoint();return API.call('listeningProxy',{listening_url:base,action:String(action||''),payload:payload||{}},{skipQueue:true})}
  const statusLabel={BARU:'Baru',BERKEMBANG:'Berkembang',BERULANG:'Berulang',ESKALASI:'Eskalasi',REDUP:'Redup','JADI HOT ISSUE':'Jadi Hot Issue'};
  const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
  function uniqueRows(list,max=500){const out=[],ids=new Set(),titles=new Set();for(const x of (list||[])){const id=String(x.cluster_id||''),t=norm(x.judul);if((id&&ids.has(id))||(t&&titles.has(t)))continue;if(id)ids.add(id);if(t)titles.add(t);out.push(x);if(out.length>=max)break}return out}
  function cleanDigest(list){return uniqueRows((list||[]).filter(x=>!['REDUP','JADI HOT ISSUE'].includes(String(x.status||''))).sort((a,b)=>Number(a.digest_rank||99)-Number(b.digest_rank||99)),7).map((x,i)=>({...x,digest_rank:i+1}))}
  function activeRows(){return uniqueRows(rows).filter(x=>Number(x.age_days||0)<=3&&!['REDUP','JADI HOT ISSUE'].includes(String(x.status||'')))}
  function categories(){return [...new Set(rows.map(x=>String(x.kategori||'Umum')).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'id'))}
  function latestDataTime(){const candidates=[executive?.generated_at,executive?.updated_at,...rows.slice(0,50).map(x=>x.last_seen)].filter(Boolean).map(v=>new Date(v).getTime()).filter(Number.isFinite);return candidates.length?Math.max(...candidates):lastRefreshAt}
  function freshnessHtml(){const ts=latestDataTime();return `<span class="listening-freshness" title="Waktu data terakhir"><span class="dot"></span>${ts?'Data '+Utils.formatDateTime(new Date(ts)):'Menunggu data'}</span>`}
  function execHtml(){
    if(!executive)return `<div class="listening-executive"><div class="listening-exec-header"><div class="listening-exec-title"><h3>Ringkasan Eksekutif Harian</h3><div class="cell-sub">Belum tersedia</div></div><span class="badge badge-orange">Belum dikurasi</span></div><p class="listening-exec-summary" style="margin-top:12px">Jalankan kurasi untuk membentuk ringkasan eksekutif harian dan 3–7 sugesti utama.</p></div>`;
    const signals=Array.isArray(executive.key_signals)?executive.key_signals:[],actions=Array.isArray(executive.recommended_actions)?executive.recommended_actions:[];
    const active=activeRows(),digest=cleanDigest(digestRows),develop=active.filter(x=>['BERKEMBANG','ESKALASI'].includes(String(x.status||''))),multi=digest.filter(x=>Number(x.source_count||0)>=2),priority=active.filter(x=>Number(x.score||0)>=80);
    return `<div class="listening-executive"><div class="listening-exec-header"><div class="listening-exec-title"><h3>Ringkasan Eksekutif Harian</h3><div class="cell-sub">${Utils.esc(executive.date?Utils.formatDate(executive.date):'Hari ini')}</div></div><span class="badge badge-green">Daily Intelligence</span></div><h4 class="listening-exec-headline">${Utils.esc(executive.headline||'Ringkasan hari ini')}</h4><p class="listening-exec-summary">${Utils.esc(executive.summary||'')}</p><div class="listening-exec-stats"><div class="listening-exec-stat"><strong>${digest.length}</strong><span>Sugesti hari ini</span></div><div class="listening-exec-stat"><strong>${develop.length}</strong><span>Berkembang / eskalasi</span></div><div class="listening-exec-stat"><strong>${multi.length}</strong><span>Multi-sumber</span></div><div class="listening-exec-stat"><strong>${priority.length}</strong><span>Prioritas aktif ≥80</span></div></div><div class="listening-exec-grid"><div class="listening-exec-box"><strong>Sinyal Utama</strong>${signals.length?`<ul>${signals.slice(0,4).map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul>`:'<div class="cell-sub">Belum ada sinyal utama.</div>'}</div><div class="listening-exec-box"><strong>Rekomendasi Tindakan</strong>${actions.length?`<ul>${actions.slice(0,4).map(x=>`<li>${Utils.esc(x)}</li>`).join('')}</ul>`:'<div class="cell-sub">Belum ada rekomendasi khusus.</div>'}</div></div></div>`
  }
  function kpiCard(icon,label,id,value,note){return `<div class="listening-kpi-card"><div class="kpi-top"><span>${Utils.esc(label)}</span><span class="kpi-icon">${icon}</span></div><strong id="${id}">${Utils.num(value)}</strong><small>${Utils.esc(note)}</small></div>`}
  function page(){
    const active=activeRows(),high=active.filter(x=>Number(x.score||0)>=80),develop=active.filter(x=>['BERKEMBANG','ESKALASI'].includes(String(x.status||''))),converted=uniqueRows(rows).filter(x=>String(x.status)==='JADI HOT ISSUE');
    return `<div class="listening-topline"><div class="section-title"><h3>Daily Issue Intelligence</h3><p>3–7 sugesti terkurasi • feed aktif 3 hari • raw 30 hari • cluster historis tetap tersimpan.</p></div><div class="actions">${freshnessHtml()}${Auth.has('listening.manage')?'<button class="btn" id="addListening">＋ Tambah Kurasi</button><button class="btn" id="runListening">↻ Jalankan Kurasi</button>':''}<button class="btn btn-primary" id="refreshListening">↻ Refresh</button></div></div>
    <div id="listeningExecutive">${execHtml()}</div>
    <div class="listening-kpi">${kpiCard('◉','Aktif 3 Hari','slKpiActive',active.length,'Cluster aktif, REDUP tidak dihitung')}${kpiCard('★','Prioritas Aktif ≥80','slKpiPriority',high.length,'Hanya isu aktif dengan score tinggi')}${kpiCard('↗','Berkembang','slKpiDeveloping',develop.length,'Berkembang + eskalasi')}${kpiCard('✦','Sugesti Harian','slKpiDigest',cleanDigest(digestRows).length,'Maksimal 7 isu unik')}${kpiCard('✓','Jadi Hot Issue','slKpiConverted',converted.length,'Sudah dipromosikan')}</div>
    <div class="listening-filter-panel"><div class="listening-filter-primary">
      <select id="listeningView" class="select"><option value="digest">Sugesti Harian</option><option value="active">3 Hari Aktif</option><option value="priority">Prioritas Tinggi</option><option value="new">Baru</option><option value="developing">Berkembang</option><option value="recurring">Berulang</option><option value="escalation">Eskalasi</option><option value="converted">Jadi Hot Issue</option><option value="all">Semua Aktif</option><option value="archive">Arsip / Redup</option></select>
      <select id="listeningTimeframe" class="select"><option value="all">Semua Waktu</option><option value="0">Hari Ini</option><option value="3">3 Hari</option><option value="7">7 Hari</option><option value="30">30 Hari</option></select>
      <select id="listeningCategory" class="select"><option value="all">Semua Kategori</option>${categories().map(x=>`<option value="${Utils.esc(x)}">${Utils.esc(x)}</option>`).join('')}</select>
      <div class="listening-search-wrap"><input id="listeningSearch" class="input" placeholder="Cari isu, ringkasan, sumber, kategori..."></div>
      <div class="listening-filter-actions"><button class="btn btn-filter" type="button" id="toggleListeningFilters">⚙ Filter</button></div>
    </div><div id="listeningAdvancedFilters" class="listening-filter-advanced ${advancedOpen?'':'hidden'}">
      <select id="listeningSentiment" class="select"><option value="all">Semua Sentimen</option><option>Negatif</option><option>Netral</option><option>Positif</option></select>
      <select id="listeningEvidence" class="select"><option value="all">Semua Bukti</option><option value="single">1 sumber / perlu verifikasi</option><option value="2">≥2 sumber</option><option value="3">≥3 sumber</option></select>
      <select id="listeningConfidence" class="select"><option value="all">Semua Confidence</option><option value="high">Tinggi ≥80%</option><option value="medium">Sedang 60–79%</option><option value="low">Rendah &lt;60%</option></select>
      <select id="listeningSort" class="select"><option value="digest">Urutan Rekomendasi/Score</option><option value="latest">Terbaru</option><option value="score">Score tertinggi</option><option value="confidence">Confidence tertinggi</option><option value="sources">Sumber terbanyak</option></select>
    </div><div id="listeningFilterSummary" class="listening-filter-summary">${filterSummaryHtml()}</div></div>
    <div id="listeningList" class="listening-list">${loaded?listHtml():`<div class="card card-pad"><div class="skeleton" style="height:180px"></div></div>`}</div>`
  }
  function updateKpis(){const active=activeRows(),set=(id,val)=>{const el=Utils.q('#'+id);if(el)el.textContent=String(val)};set('slKpiActive',active.length);set('slKpiPriority',active.filter(x=>Number(x.score||0)>=80).length);set('slKpiDeveloping',active.filter(x=>['BERKEMBANG','ESKALASI'].includes(String(x.status||''))).length);set('slKpiDigest',cleanDigest(digestRows).length);set('slKpiConverted',uniqueRows(rows).filter(x=>String(x.status)==='JADI HOT ISSUE').length);const ex=Utils.q('#listeningExecutive');if(ex)ex.innerHTML=execHtml();const fresh=Utils.q('.listening-freshness');if(fresh){const ts=latestDataTime();fresh.innerHTML=`<span class="dot"></span>${ts?'Data '+Utils.formatDateTime(new Date(ts)):'Menunggu data'}`}}
  function baseVisible(){if(view==='digest')return cleanDigest(digestRows);let r=uniqueRows(rows);if(view==='active')r=r.filter(x=>Number(x.age_days||0)<=3&&!['REDUP','JADI HOT ISSUE'].includes(String(x.status||'')));if(view==='priority')r=r.filter(x=>Number(x.age_days||0)<=3&&Number(x.score||0)>=80&&!['REDUP','JADI HOT ISSUE'].includes(String(x.status||'')));if(view==='new')r=r.filter(x=>String(x.status)==='BARU');if(view==='developing')r=r.filter(x=>String(x.status)==='BERKEMBANG');if(view==='recurring')r=r.filter(x=>String(x.status)==='BERULANG');if(view==='escalation')r=r.filter(x=>String(x.status)==='ESKALASI');if(view==='converted')r=r.filter(x=>String(x.status)==='JADI HOT ISSUE');if(view==='archive')r=r.filter(x=>String(x.status)==='REDUP');if(view==='all')r=r.filter(x=>!['REDUP','JADI HOT ISSUE'].includes(String(x.status||'')));return r}
  function visible(){let r=baseVisible();if(timeframe!=='all'&&view!=='digest'){const days=Number(timeframe);r=r.filter(x=>days===0?Number(x.age_days||0)===0:Number(x.age_days||0)<=days)}if(category!=='all')r=r.filter(x=>String(x.kategori||'Umum')===category);if(sentiment!=='all')r=r.filter(x=>String(x.sentimen||'Netral')===sentiment);if(evidence==='single')r=r.filter(x=>Number(x.source_count||0)<2);else if(evidence!=='all')r=r.filter(x=>Number(x.source_count||0)>=Number(evidence));if(confidence==='high')r=r.filter(x=>Number(x.confidence||0)>=80);if(confidence==='medium')r=r.filter(x=>Number(x.confidence||0)>=60&&Number(x.confidence||0)<80);if(confidence==='low')r=r.filter(x=>Number(x.confidence||0)<60);if(query){const q=query.toLowerCase();r=r.filter(x=>[x.judul,x.ringkasan,x.sumber_utama,x.kategori,x.sentimen].some(v=>String(v||'').toLowerCase().includes(q)))}
    if(sort==='latest')r.sort((a,b)=>new Date(b.last_seen||0)-new Date(a.last_seen||0));else if(sort==='confidence')r.sort((a,b)=>Number(b.confidence||0)-Number(a.confidence||0));else if(sort==='sources')r.sort((a,b)=>Number(b.source_count||0)-Number(a.source_count||0)||Number(b.item_count||0)-Number(a.item_count||0));else if(sort==='score')r.sort((a,b)=>Number(b.score||0)-Number(a.score||0));else if(view==='digest')r.sort((a,b)=>Number(a.digest_rank||99)-Number(b.digest_rank||99));else r.sort((a,b)=>Number(b.score||0)-Number(a.score||0));return r.slice(0,100)}
  function badgeClass_(x){if(String(x.status)==='ESKALASI'||Number(x.score||0)>=85)return 'badge-red';if(String(x.status)==='BARU')return 'badge-blue';if(String(x.status)==='JADI HOT ISSUE')return 'badge-green';return 'badge-orange'}
  function statusClass_(x){return 'status-'+String(x.status||'BARU').replace(/\s+/g,'-')}
  function filterSummaryHtml(){const out=[];if(view!=='digest')out.push(statusLabel[String(view).toUpperCase()]||({active:'3 Hari Aktif',priority:'Prioritas Tinggi',all:'Semua Aktif',archive:'Arsip / Redup'}[view])||view);if(timeframe!=='all')out.push(timeframe==='0'?'Hari Ini':timeframe+' Hari');if(category!=='all')out.push(category);if(sentiment!=='all')out.push(sentiment);if(evidence!=='all')out.push(evidence==='single'?'1 sumber':`≥${evidence} sumber`);if(confidence!=='all')out.push('Confidence '+({high:'≥80%',medium:'60–79%',low:'<60%'}[confidence]||confidence));if(query)out.push('Cari: '+query);return out.map(x=>`<span class="filter-chip">${Utils.esc(x)}</span>`).join('')}
  function listHtml(){const r=visible();if(!r.length)return `<div class="card empty"><strong>${view==='digest'?'Belum ada sugesti harian.':'Belum ada isu pada filter ini.'}</strong><p>${view==='digest'?'Jalankan kurasi/rebuild untuk membentuk DAILY_DIGEST terbaru.':'Ubah filter atau jalankan kurasi terbaru.'}</p></div>`;return r.map(x=>{
      const src=Number(x.source_count||0),items=Number(x.item_count||0),conf=Number(x.confidence||0),score=Number(x.score||0),status=String(x.status||'BARU');
      return `<article class="listening-item ${statusClass_(x)}"><div class="listening-head"><div class="listening-head-main"><div class="listening-title-row">${view==='digest'&&x.digest_rank?`<span class="badge badge-green">#${Utils.num(x.digest_rank)} Sugesti</span>`:''}<span class="badge ${badgeClass_(x)}">${Utils.esc(statusLabel[status]||statusLabel[String(status).toUpperCase()]||status)}</span><span class="badge badge-blue">${Utils.esc(x.kategori||'Umum')}</span>${String(x.sentimen||'Netral')!=='Netral'?`<span class="badge ${String(x.sentimen)==='Negatif'?'badge-red':'badge-green'}">${Utils.esc(x.sentimen)}</span>`:''}</div><h3 class="listening-title">${Utils.esc(x.judul||'Isu')}</h3><div class="listening-evidence"><span class="evidence-pill"><strong>${Utils.num(src)}</strong> sumber</span><span class="evidence-pill"><strong>${Utils.num(items)}</strong> temuan</span><span class="evidence-pill"><strong>${Utils.num(conf)}%</strong> confidence</span><span class="evidence-pill">Terakhir ${Utils.formatDate(x.last_seen)}</span>${x.sumber_utama?`<span class="evidence-pill">${Utils.esc(x.sumber_utama)}</span>`:''}</div></div><div class="listening-score-box" title="Priority score"><span>Score</span><strong>${Utils.num(score)}</strong></div></div><div class="listening-summary">${Utils.esc(x.ringkasan||'Belum ada ringkasan.')}</div>${src<2?`<div class="listening-verification"><span>⚠</span><span><strong>Perlu verifikasi tambahan.</strong> Temuan saat ini baru berasal dari satu sumber. Cek sumber kedua sebelum dijadikan Hot Issue.</span></div>`:''}${x.why_it_matters?`<div class="listening-why"><strong>${view==='digest'?'Mengapa direkomendasikan':'Catatan intelligence'}</strong>${Utils.esc(x.why_it_matters)}</div>`:''}<div class="listening-actions">${x.link_utama?`<button class="btn btn-sm" data-sl-open="${Utils.esc(x.link_utama)}">↗ Sumber Utama</button>`:''}${Auth.has('listening.convert')&&status!=='JADI HOT ISSUE'?`<button class="btn btn-sm btn-primary" data-sl-hot="${Utils.esc(x.cluster_id)}">Jadikan Hot Issue</button>`:''}</div></article>`}).join('')}
  function refreshFilterOptions(){const el=Utils.q('#listeningCategory');if(!el)return;const current=category,opts=['<option value="all">Semua Kategori</option>'].concat(categories().map(x=>`<option value="${Utils.esc(x)}">${Utils.esc(x)}</option>`));el.innerHTML=opts.join('');el.value=categories().includes(current)?current:'all';if(el.value==='all')category='all'}
  function syncFilterControls(){const vals={listeningView:view,listeningTimeframe:timeframe,listeningCategory:category,listeningSentiment:sentiment,listeningEvidence:evidence,listeningConfidence:confidence,listeningSort:sort};Object.entries(vals).forEach(([id,val])=>{const el=Utils.q('#'+id);if(el)el.value=val});const s=Utils.q('#listeningSearch');if(s&&s.value!==query)s.value=query;const adv=Utils.q('#listeningAdvancedFilters');if(adv)adv.classList.toggle('hidden',!advancedOpen);const sum=Utils.q('#listeningFilterSummary');if(sum)sum.innerHTML=filterSummaryHtml()}
  function rerender(){const box=Utils.q('#listeningList');if(box)box.innerHTML=listHtml();updateKpis();syncFilterControls()}
  async function load(force=false){if(busy)return;busy=true;lastError='';try{let out=await call('listDashboard',{days:3650,limit:500});if(out&&out.data&&typeof out.data==='object'&&!Array.isArray(out.data)&&!Array.isArray(out.rows))out=out.data;rows=uniqueRows(Array.isArray(out?.rows)?out.rows:[]);digestRows=cleanDigest(Array.isArray(out?.digest_rows)?out.digest_rows:[]);executive=out?.executive&&typeof out.executive==='object'?out.executive:null;lastRefreshAt=Date.now();loaded=true;refreshFilterOptions();rerender()}catch(e){loaded=true;lastError=String(e?.message||e);const box=Utils.q('#listeningList');if(box)box.innerHTML=`<div class="card empty"><strong>Social Listening belum siap.</strong><p>${Utils.esc(lastError)}</p><button class="btn btn-primary" type="button" id="retryListeningInline">Coba Lagi</button></div>`;Utils.q('#retryListeningInline')?.addEventListener('click',()=>load(true));updateKpis()}finally{busy=false}}
  function addCurated(){Utils.modal('Tambah Hasil Kurasi',`<form id="slCuratedForm"><div class="form-grid"><div class="form-group full"><label>Judul isu *</label><input class="input" name="judul" required></div><div class="form-group full"><label>Ringkasan *</label><textarea class="textarea" name="ringkasan" required></textarea></div><div class="form-group"><label>Sumber</label><input class="input" name="sumber_utama" placeholder="Media / akun / hasil daily listening"></div><div class="form-group"><label>Link</label><input class="input" type="url" name="link_utama"></div><div class="form-group"><label>Kategori</label><input class="input" name="kategori"></div><div class="form-group"><label>Score 0–100</label><input class="input" type="number" min="0" max="100" name="score" value="75"></div></div></form>`,`<button class="btn" data-close-modal>Batal</button><button class="btn btn-primary" id="saveSlCurated">Simpan Kurasi</button>`,'wide');Utils.q('#saveSlCurated').onclick=async()=>{const f=Utils.q('#slCuratedForm');if(!f.reportValidity())return;const d=Utils.formData(f);try{await call('addCurated',d);Utils.closeModal();await load(true);Utils.toast('Hasil kurasi masuk Social Listening','success')}catch(e){Utils.toast(e.message,'error')}}}
  const MARK_QUEUE_KEY='mwg_sl_mark_pending_v1';function markQueue(){try{return JSON.parse(localStorage.getItem(MARK_QUEUE_KEY)||'[]')}catch{return []}}function saveMarkQueue(q){try{localStorage.setItem(MARK_QUEUE_KEY,JSON.stringify((q||[]).slice(-30)))}catch{}}function queueMark(clusterId,hotIssueId){const q=markQueue().filter(x=>String(x.cluster_id)!==String(clusterId));q.push({cluster_id:String(clusterId),hot_issue_id:String(hotIssueId),at:Date.now()});saveMarkQueue(q)}function clearMark(clusterId){saveMarkQueue(markQueue().filter(x=>String(x.cluster_id)!==String(clusterId)))}
  async function markConverted(clusterId,hotIssueId){const apply=list=>{const x=list.find(r=>String(r.cluster_id)===String(clusterId));if(x){x.status='JADI HOT ISSUE';x.hot_issue_id=hotIssueId}};apply(rows);apply(digestRows);rerender();queueMark(clusterId,hotIssueId);let last;for(const wait of [0,1200,4000]){if(wait)await new Promise(r=>setTimeout(r,wait));try{const out=await call('markCandidate',{cluster_id:clusterId,hot_issue_id:hotIssueId});clearMark(clusterId);return out}catch(e){last=e}}console.warn('Status cluster belum tersinkron:',last);return {pending:true}}
  async function flushMarks(){for(const x of markQueue()){try{await call('markCandidate',{cluster_id:x.cluster_id,hot_issue_id:x.hot_issue_id});clearMark(x.cluster_id)}catch{break}}}
  function bindFilters(){const binds=[['#listeningView',v=>view=v],['#listeningTimeframe',v=>timeframe=v],['#listeningCategory',v=>category=v],['#listeningSentiment',v=>sentiment=v],['#listeningEvidence',v=>evidence=v],['#listeningConfidence',v=>confidence=v],['#listeningSort',v=>sort=v]];binds.forEach(([sel,set])=>Utils.q(sel)?.addEventListener('change',e=>{set(e.target.value);rerender()}));const s=Utils.q('#listeningSearch');if(s)s.addEventListener('input',Utils.debounce(()=>{query=s.value.trim();rerender()},120));Utils.q('#toggleListeningFilters')?.addEventListener('click',()=>{advancedOpen=!advancedOpen;syncFilterControls()})}
  function init(){flushMarks().catch(()=>{});Utils.q('#refreshListening')?.addEventListener('click',()=>load(true));Utils.q('#runListening')?.addEventListener('click',async()=>{try{Utils.toast('Kurasi berjalan di project Listening…','info');await call('runCollector',{});await load(true);Utils.toast('Kurasi selesai','success')}catch(e){Utils.toast(e.message,'error')}});Utils.q('#addListening')?.addEventListener('click',addCurated);bindFilters();Utils.q('#listeningList')?.addEventListener('click',async e=>{const open=e.target.closest('[data-sl-open]');if(open)return window.open(open.dataset.slOpen,'_blank','noopener');const hot=e.target.closest('[data-sl-hot]');if(!hot)return;const x=rows.find(r=>String(r.cluster_id)===String(hot.dataset.slHot))||digestRows.find(r=>String(r.cluster_id)===String(hot.dataset.slHot));if(!x)return;HotIssue.openForm({_listening_cluster_id:x.cluster_id,judul:x.judul||'',deskripsi:x.ringkasan||'',link:x.link_utama||'',sumber:x.sumber_utama||'Social Listening',kategori:x.kategori||'',urgensi:Number(x.score||0)>=85?'Tinggi':Number(x.score||0)>=70?'Sedang':'Rendah',sentimen:x.sentimen||'Netral',ringkasan:x.ringkasan||''})});syncFilterControls();load(false)}
  function onHotIssueSaved(record){const cid=String(record?._listening_cluster_id||'');if(!cid)return;return markConverted(cid,String(record.id||''))}
  function applyPreferences(p){p=p||{};view=p.view||view;timeframe=p.timeframe||timeframe;evidence=p.evidence||evidence;confidence=p.confidence||confidence;sort=p.sort||sort;if(Utils.q('#listeningList'))rerender();return {view,timeframe,evidence,confidence,sort}}
  return {page,init,load,onHotIssueSaved,applyPreferences}
})();
const App = (() => {
  const routes={dashboard:{title:'Dashboard',sub:'Ringkasan produksi konten'},briefs:{title:'Brief Konten',sub:'Perencanaan dan approval'},tasks:{title:'Tugas',sub:'Distribusi dan progres kerja'},kanban:{title:'Kanban',sub:'Alur produksi visual'},calendar:{title:'Kalender',sub:'Jadwal brief, tugas, dan siaga staf'},hotissues:{title:'Hot Issue',sub:'Monitoring isu prioritas'},listening:{title:'Social Listening',sub:'Daily Issue Intelligence terkurasi'},meetings:{title:'Rapat',sub:'Agenda dan notulen'},reports:{title:'Reporting',sub:'Report harian produksi'},htmlfiles:{title:'Dokumen HTML',sub:'Upload dan preview laporan analis'},footages:{title:'Footage',sub:'Penyimpanan link Google Drive footage'},insights:{title:'Insight Tracker',sub:'Insight multi-platform tanpa API resmi'},aistudio:{title:'Wadul AI Studio',sub:'Draf, pemeriksaan, analisis, dan trainer Gemini'},accounts:{title:'Akun',sub:'Hak akses pengguna'},templates:{title:'Template',sub:'Preset brief konten'},activity:{title:'Activity Log',sub:'Audit aktivitas aplikasi'},health:{title:'Kesehatan Sistem',sub:'Health Check dan Error Log'},settings:{title:'Pengaturan',sub:'Koneksi dan konfigurasi'}};
  let current='dashboard',notifPollTimer=null,notifRefreshBusy=false,globalEventsBound=false,routeRefreshTimer=0;
  function renderLogin(){window.__MWG_BOOT__?.ready?.();document.body.classList.remove('public-mode');Utils.q('#app').innerHTML=`<div class="login-screen"><div class="login-hero"><div class="brand" style="padding:0"><div class="brand-mark"><img src="${APP_LOGO_DATA}" alt="Logo MEDIA WG"></div><div><h1>${Utils.esc(Config.data.appName)}</h1><p>${Utils.esc(Config.data.organization)}</p></div></div><div class="login-copy"><span class="badge badge-blue">Production Management Platform</span><h1>Satu pusat kendali untuk seluruh produksi konten pemerintahan.</h1><p>Rencanakan brief, distribusikan tugas, monitor kalender, kelola rapat, analisa performa, dan hasilkan laporan profesional.</p><div class="feature-list"><div class="feature-item">🗂️ Brief & approval flow</div><div class="feature-item">🧩 Kanban drag-and-drop</div><div class="feature-item">📅 Kalender terintegrasi</div><div class="feature-item">📊 Analytics & reporting</div></div></div><small style="color:#64748b">Single File Application • Google Spreadsheet Database • v${APP_VERSION}</small></div><div class="login-panel"><div class="login-card"><div style="display:flex;justify-content:flex-end;margin-bottom:8px"><button class="icon-btn" type="button" data-action="theme-cycle" title="Ganti tema" aria-label="Ganti tema"><span data-theme-icon>${Theme.icon()}</span></button></div><div class="brand-mark" style="margin-bottom:18px"><img src="${APP_LOGO_DATA}" alt="Logo MEDIA WG"></div><h2>Selamat datang</h2><p>Masuk untuk mengelola produksi konten.</p><form id="loginForm"><div class="form-group"><label>Username</label><input class="input" name="username" autocomplete="username" required value="${API.isDemo()?'admin':''}"></div><div class="form-group"><label>Password</label><input class="input" name="password" type="password" autocomplete="current-password" required value="${API.isDemo()?'admin123':''}"></div><button class="btn btn-primary" style="width:100%;height:46px" type="submit">Masuk ke CMS</button></form><button class="btn btn-soft pwa-login-btn browser-only" type="button" data-pwa-install>📲 Instal Aplikasi di HP</button><div class="login-note">${API.isDemo()?'<strong>Mode Demo Lokal</strong><br>Superadmin: admin / admin123<br>Analis: analis / analis123<br>Staf: manda / staf123':'Terhubung ke Google Apps Script. Gunakan akun pada sheet AKUN.'}</div><div class="login-links"><a href="#public">Buka Kalender Publik</a><span>${API.isDemo()?'Data tersimpan lokal':'Spreadsheet mode'} • v${APP_VERSION} • Login Minimal • 1 Request</span></div></div></div></div>`;const loginTheme=Utils.q('[data-action="theme-cycle"]');if(loginTheme)loginTheme.onclick=Theme.cycle;Utils.q('#loginForm').onsubmit=async e=>{e.preventDefault();const d=Utils.formData(e.target);const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Masuk...';try{await Auth.login(d.username,d.password);btn.textContent='Membuka CMS...';await init()}catch(err){Utils.toast(err.message,'error');btn.disabled=false;btn.textContent='Masuk ke CMS'}}}
  async function init(){
    if(location.hash==='#public')return publicCalendar();
    if(!Auth.session)return renderLogin();
    // v1.20.1: jangan pernah blok first paint karena IndexedDB/config/network.
    // Shell + route tampil segera; cache dan sinkronisasi menyusul di background.
    renderShell();updateNotif();
    const requested=location.hash.slice(1),route=routes[requested]?requested:current;

    // v1.30.7 FAST BOOT:
    // first paint tidak menunggu IndexedDB, ReferenceManager, atau network.
    navigate(route,false);

    // Cache inti masuk setelah UI tampil. Begitu cache selesai, route aktif dirender ulang
    // tanpa menunggu reference pack dari server.
    const coreHydrate=BackgroundSyncManager.hydrateInitialCache();
    const refHydrate=ReferenceManager.hydrateCache().catch(()=>false);

    coreHydrate.then(()=>{
      if(Auth.session&&current===route)scheduleRouteRefresh(route,0);
      return BackgroundSyncManager.start();
    }).catch(err=>{
      console.warn('Hydrate cache inti gagal, lanjut sinkronisasi:',err);
      BackgroundSyncManager.start().catch(()=>{});
    });

    // Reference data tidak lagi menghalangi Dashboard/daftar.
    // Form yang benar-benar membutuhkan reference tetap memanggil ensure() sendiri.
    refHydrate.then(()=>ReferenceManager.ensure()).then(()=>{if(StaffRoster.canView())return StaffRoster.ensure()}).catch(()=>{});

    // Probe non-esensial baru berjalan setelah first paint.
    setTimeout(()=>{if(Auth.session)Store.refreshApiInfo(true).catch(()=>{})},5000);
    startNotificationPolling();
    setTimeout(()=>ErrorReporter.init(),2200);
    setTimeout(()=>{const token=Auth.session?.token,before=JSON.stringify([Auth.session?.user?.role,Auth.session?.user?.permissions,Auth.session?.user?.permissions_override]);Auth.refreshPermissions().then(()=>{if(Auth.session?.token!==token)return;const after=JSON.stringify([Auth.session?.user?.role,Auth.session?.user?.permissions,Auth.session?.user?.permissions_override]);if(before!==after){if(Utils.q('.app-shell'))renderShell();if(Auth.session)navigate(current,false)}}).catch(()=>{})},8000);
    setTimeout(async()=>{try{if(!Auth.session||StaffRoster.ready()||!Auth.has('settings.view'))return;const s=await API.call('getSystemSettings',{}, {skipQueue:true,fastFail:true});if(s&&typeof s==='object'){Store.systemSettings={...(Store.systemSettings||{}),...s};Store.persistCache?.().catch(()=>{});if(current==='settings')navigate('settings',false)}}catch(e){}},10000);
  }
  function navItems(){const all=[['dashboard','⌂','Dashboard',['dashboard.view']],['briefs','🗂','Brief',['brief.view']],['tasks','✓','Tugas',['task.view_own','task.view_all']],['kanban','▦','Kanban',['brief.view']],['calendar','▣','Kalender',['calendar.view']],['hotissues','🔥','Hot Issue',['hotissue.view']],['listening','📻','Social Listening',['listening.view']],['meetings','📝','Rapat',['meeting.view']],['reports','📊','Reporting',['report.view']],['htmlfiles','⌘','HTML Analis',['html.view']],['footages','🎬','Footage',['footage.view']],...(InsightTracker.isDesktop()?[['insights','📡','Insight Tracker',['insight.view']]]:[]),['aistudio','✨','Wadul AI Studio',['ai.use']]];return all.filter(x=>x[3].some(p=>Auth.has(p)))}
  function openMobileNav(){Utils.q('.sidebar')?.classList.add('mobile-open');Utils.q('.mobile-nav-overlay')?.classList.add('open');document.body.style.overflow='hidden'}
  function closeMobileNav(){Utils.q('.sidebar')?.classList.remove('mobile-open');Utils.q('.mobile-nav-overlay')?.classList.remove('open');document.body.style.overflow=''}
  function renderShell(){window.__MWG_BOOT__?.ready?.();const u=Auth.session.user;Utils.q('#app').innerHTML=`<div class="app-shell"><aside class="sidebar"><button class="mobile-nav-close" type="button" data-action="mobile-nav-close" aria-label="Tutup menu">✕</button><div class="brand"><div class="brand-mark"><img src="${APP_LOGO_DATA}" alt="Logo MEDIA WG"></div><div><h1>${Utils.esc(Config.data.appName)}</h1><p>Manajemen Konten</p></div></div><div class="nav-section">Workspace</div><nav>${navItems().map(([r,i,l])=>`<button class="nav-item" data-route="${r}"><span class="nav-icon">${i}</span>${l}</button>`).join('')}</nav>${(Auth.has('account.view')||Auth.has('health.view')||Auth.has('settings.view')||Auth.has('template.view')||Auth.has('activity.view'))?`<div class="nav-section">Administrasi</div><nav>${Auth.has('template.view')?'<button class="nav-item" data-route="templates"><span class="nav-icon">▤</span>Template</button>':''}${Auth.has('account.view')?'<button class="nav-item" data-route="accounts"><span class="nav-icon">👥</span>Akun</button>':''}${Auth.has('activity.view')?'<button class="nav-item" data-route="activity"><span class="nav-icon">◷</span>Activity Log</button>':''}${Auth.has('health.view')?'<button class="nav-item" data-route="health"><span class="nav-icon">🩺</span>Kesehatan Sistem</button>':''}${Auth.has('settings.view')?'<button class="nav-item" data-route="settings"><span class="nav-icon">⚙</span>Pengaturan</button>':''}</nav>`:''}<div class="sidebar-footer"><div class="user-mini"><div class="avatar">${Utils.initials(u.nama)}</div><div><strong>${Utils.esc(u.nama)}</strong><span>${Utils.esc(u.role)}</span></div></div><button class="nav-item" style="margin-top:12px" data-action="logout"><span class="nav-icon">↪</span>Keluar</button><div class="app-version">v${APP_VERSION} • Build ${APP_BUILD}</div></div></aside><div class="mobile-nav-overlay" data-action="mobile-nav-close"></div><main class="main"><header class="topbar"><button class="icon-btn mobile-menu-btn" type="button" data-action="mobile-nav-open" aria-label="Buka menu navigasi">☰</button><div class="page-heading"><h2 id="pageTitle">Dashboard</h2><p id="pageSub">Ringkasan produksi konten</p></div><div class="global-search"><span class="search-ico">⌕</span><input id="globalSearch" placeholder="Cari brief, tugas, footage, hot issue, rapat..."><div id="searchResults" class="search-results hidden"></div></div><div class="top-actions"><button class="icon-btn" type="button" data-action="theme-cycle" title="Ganti tema" aria-label="Ganti tema"><span class="theme-icon" data-theme-icon>${Theme.icon()}</span></button><button class="icon-btn pwa-install-icon browser-only" type="button" data-pwa-install title="Instal aplikasi" aria-label="Instal aplikasi">📲</button><button class="icon-btn" data-action="profile">${Utils.initials(u.nama)}</button><div id="globalSyncIndicator" class="sync-indicator syncing" title="Menyiapkan sinkronisasi"><span class="sync-dot"></span><span class="sync-label">Menyiapkan sinkronisasi</span><span class="sync-short">…</span></div></div></header><section class="content" id="pageContent"><div class="skeleton" style="height:140px"></div></section></main><button class="fab" data-action="context-add">＋</button><nav class="bottom-nav">${navItems().slice(0,5).map(([r,i,l])=>`<button data-route="${r}"><span>${i}</span>${l}</button>`).join('')}</nav></div>`;bindGlobal();updateNotif()}
  async function reload(route=current,force=false){try{await Store.load({force});updateNotif();navigate(route,false)}catch(e){Utils.toast(e.message,'error');Utils.q('#pageContent').innerHTML=`<div class="card empty"><div class="empty-icon">⚠️</div><strong>Gagal memuat data</strong><p>${Utils.esc(e.message)}</p></div>`}}
  function navigate(route,push=true){
    closeMobileNav();if(!routes[route])route='dashboard';
    const allowed=navItems().map(x=>x[0]).concat(Auth.has('account.view')?['accounts']:[],Auth.has('settings.view')?['settings']:[],Auth.has('template.view')?['templates']:[],Auth.has('activity.view')?['activity']:[],Auth.has('health.view')?['health']:[]);
    if(!allowed.includes(route))route=allowed[0];current=route;if(push)history.replaceState(null,'','#'+route);
    BackgroundSyncManager.boostRoute(route);
    Utils.qa('[data-route]').forEach(x=>x.classList.toggle('active',x.dataset.route===route));
    Utils.q('#pageTitle').textContent=routes[route].title;Utils.q('#pageSub').textContent=routes[route].sub;
    let html='';switch(route){case'dashboard':html=Dashboard.page();break;case'briefs':html=BriefModule.page();break;case'tasks':html=TaskModule.page();break;case'kanban':html=Kanban.page();break;case'calendar':html=CalendarModule.page();break;case'hotissues':html=HotIssue.page();break;case'listening':html=SocialListening.page();break;case'meetings':html=Meeting.page();break;case'reports':html=Report.page();break;case'htmlfiles':html=HtmlDocumentModule.page();break;case'footages':html=FootageModule.page();break;case'insights':html=InsightTracker.page();break;case'aistudio':html=AIStudio.page();break;case'accounts':html=AdminModule.accountsPage();break;case'templates':html=AdminModule.templatesPage();break;case'activity':html=AdminModule.activityPage();break;case'health':html=SystemHealthModule.page();break;case'settings':html=Settings.page();break}
    Utils.q('#pageContent').innerHTML=html;afterRender(route,false)
  }
  function ensureLazyRoute(route){BackgroundSyncManager.boostRoute(route)}
  function afterRender(route,waiting=false){
    ensureLazyRoute(route);if(waiting)return;
    if(route==='dashboard')Dashboard.bind();if(route==='briefs')BriefModule.bindFilters();if(route==='tasks')TaskModule.bindFilters();if(route==='kanban')Kanban.bind();if(route==='calendar')CalendarModule.bind();if(route==='hotissues')HotIssue.bind();if(route==='listening')SocialListening.init();if(route==='meetings')Meeting.bind();if(route==='reports')Report.bind();if(route==='htmlfiles')HtmlDocumentModule.bind();if(route==='footages')FootageModule.init();if(route==='insights')InsightTracker.init();if(route==='aistudio')AIStudio.init();if(route==='health')SystemHealthModule.init();if(route==='settings')Settings.bind();if(route==='accounts'){ReferenceManager.ensure().catch(e=>Utils.toast('Daftar akun belum dapat dimuat: '+e.message,'error'));StaffRoster.ensure().catch(e=>{Utils.toast('Status staf belum dapat dimuat: '+e.message,'error')})}
  }
  function scheduleRouteRefresh(route=current,delay=45){clearTimeout(routeRefreshTimer);const expected=route;routeRefreshTimer=setTimeout(()=>{if(Auth.session&&current===expected&&BackgroundSyncManager.routeReady(expected))navigate(expected,false)},delay)}
  function bindGlobal(){if(!globalEventsBound){
    document.addEventListener('click',handleAction);
    window.addEventListener('mwg:sync-module',e=>{const id=e.detail?.id;if(!id)return;BackgroundSyncManager.renderIndicator();const deps={dashboard:['briefs','tasks','dashboard','hotIssues'],briefs:['briefs'],tasks:['tasks'],kanban:['briefs','tasks','kanban'],calendar:['briefs','tasks','calendar'],hotissues:['hotIssues'],meetings:['meetings'],reports:['reporting'],htmlfiles:['htmlDocuments'],footages:['footages'],insights:['insights'],aistudio:['aistudio'],accounts:['accounts'],templates:['templates'],health:['health'],settings:['health','aistudio']};if((deps[current]||[]).includes(id))scheduleRouteRefresh(current)});
    window.addEventListener('mwg:sync-state',()=>BackgroundSyncManager.renderIndicator());
    window.addEventListener('mwg:staff-roster',()=>{if(current==='accounts'&&!Utils.q('#accountForm'))scheduleRouteRefresh('accounts',0)});
    window.addEventListener('mwg:references-ready',()=>{if(['briefs','tasks','kanban','calendar','accounts','templates'].includes(current))scheduleRouteRefresh(current,60)});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Auth.session){const age=Date.now()-new Date(Store.lastSyncAt||0).getTime();if(age>120000)BackgroundSyncManager.refreshAll().catch(()=>{})}});
    globalEventsBound=true
  }
  Utils.qa('[data-route]').forEach(b=>b.onclick=()=>navigate(b.dataset.route));const gs=Utils.q('#globalSearch');if(gs){gs.oninput=Utils.debounce(()=>globalSearch(gs.value),180);gs.onblur=()=>setTimeout(()=>Utils.q('#searchResults')?.classList.add('hidden'),180)}window.onresize=Utils.debounce(()=>{if(current==='dashboard')Dashboard.scheduleCharts?.(250)},350);BackgroundSyncManager.renderIndicator()}
  async function handleAction(e){const el=e.target.closest('[data-action]');if(!el)return;const a=el.dataset.action,id=el.dataset.id;switch(a){case'theme-cycle':Theme.cycle();break;case'mobile-nav-open':openMobileNav();break;case'mobile-nav-close':closeMobileNav();break;case'logout':stopNotificationPolling();Auth.logout();break;case'export-calendar':SimpleCalendarExport.open();break;case'import-brief':BriefImport.open();break;case'new-brief':await BriefModule.openForm();break;case'edit-brief':await BriefModule.openById(id);break;case'view-brief':BriefModule.view(id);break;case'copy-brief':{const b=await BriefModule.ensureFull(id);if(b)Utils.copy(BriefModule.waText(b));break}case'send-brief-wa':BriefModule.sendWhatsApp(id,el.dataset.person);break;case'pdf-dashboard':Dashboard.print();break;case'pdf-brief':{const b=await BriefModule.ensureFull(id);if(b)BriefModule.printBrief(b);break}case'archive-brief':BriefModule.archive(id,el.dataset.archived==='true');break;case'delete-brief':BriefModule.del(id);break;case'export-brief':BriefModule.exportExcel();break;case'new-task':await TaskModule.openForm();break;case'view-task':TaskModule.view(id);break;case'edit-task':await TaskModule.openById(id);break;case'copy-task':{const t=await TaskModule.ensureFull(id);if(t)Utils.copy(TaskModule.waText(t));break}case'archive-task':TaskModule.archive(id,el.dataset.archived==='true');break;case'delete-task':TaskModule.del(id);break;case'export-task':TaskModule.exportExcel();break;case'new-hot':HotIssue.openForm();break;case'view-hot':await HotIssue.view(id);break;case'analyze-hot':await HotIssue.analyzeExisting(id);break;case'complaint-hot':await HotIssue.openComplaintFlow(id);break;case'complaint-confirm-id':HotIssue.openComplaintConfirm(id);break;case'open-complaint-form':await HotIssue.openComplaintForm(id);break;case'copy-complaint-data':{const h=Store.hotIssueById(id);if(h){Utils.copy(HotIssue.complaintClipboardText(h));if(h._lite)HotIssue.prefetch(id).catch(()=>{})}break}case'complaint-cancel':await HotIssue.cancelComplaint(id);break;case'hot-workflow':await HotIssue.openWorkflow(id);break;case'hot-evidence':await HotIssue.openEvidence(id);break;case'hot-feedback':await HotIssue.saveIntelligenceFeedback(id,el.dataset.rating);break;case'ai-draft-hot':{await HotIssue.ensureFull(id);AIStudio.openWithContext('draft',id);}break;case'ai-review-brief':AIStudio.openWithContext('review',id);break;case'ai-narrative-brief':AIStudio.openWithContext('insight',id);break;case'edit-hot':await HotIssue.openById(id);break;case'delete-hot':HotIssue.del(id);break;case'open-link':if(el.dataset.url)window.open(el.dataset.url,'_blank');break;case'new-meeting':Meeting.openForm();break;case'edit-meeting':await Meeting.openById(id);break;case'view-meeting':await Meeting.view(id);break;case'pdf-meeting':{const r=await Meeting.ensureFull(id);if(r)Meeting.print(r);break}case'delete-meeting':Meeting.del(id);break;case'copy-report':Utils.copy(Report.wa());break;case'pdf-report':Report.print();break;case'export-report':Report.exportExcel();break;case'refresh-accounts':await AdminModule.refreshAccounts();break;case'new-account':AdminModule.accountForm();break;case'edit-account':AdminModule.accountForm(Store.accounts.find(x=>x.id===id));break;case'delete-account':AdminModule.deleteAccount(id);break;case'new-template':AdminModule.templateForm();break;case'edit-template':AdminModule.templateForm(Store.templates.find(x=>x.id===id));break;case'delete-template':AdminModule.deleteTemplate(id);break;case'new-html-document':HtmlDocumentModule.openForm();break;case'view-html-document':HtmlDocumentModule.view(id);break;case'open-html-public':HtmlDocumentModule.openPublic(id);break;case'copy-html-public':HtmlDocumentModule.copyPublic(id);break;case'refresh-html-public':HtmlDocumentModule.refreshPublic(id);break;case'delete-html-document':HtmlDocumentModule.del(id);break;case'new-footage':FootageModule.openForm();break;case'edit-footage':FootageModule.openForm(FootageModule.get(id)||{});break;case'copy-footage-link':{const f=FootageModule.get(id);if(f)Utils.copy(f.link_gdrive||'');break}case'delete-footage':FootageModule.del(id);break;case'retry-footage-sync':FootageModule.retry(id);break;case'update-insight-link':InsightTracker.updateLink(id);break;case'update-all-insights':InsightTracker.updateAll();break;case'test-insight-extension':InsightTracker.testExtension();break;case'export-insight-audit':InsightTracker.exportAudit();break;case'screenshot-insight':InsightTracker.screenshotInput(id);break;case'manual-insight-link':InsightTracker.manualInput(id);break;case'capture-comments':InsightTracker.captureComments(id);break;case'view-comment-intelligence':InsightTracker.viewCommentIntelligence(id);break;case'profile':profile();break;case'context-add':contextAdd();break;case'test-api':try{const h=await API.probeHealth();Store.apiInfo=h;Utils.toast(`${h.message||'Koneksi berhasil'} • GS v${h.version||'-'}`,'success');if(current==='settings')navigate('settings',false)}catch(err){Utils.toast(err.message,'error')}break;case'reset-demo':if(confirm('Reset seluruh data demo?')){LocalDB.reset();await reload(current);Utils.toast('Data demo direset','success')}break}}
  async function globalSearch(term){
    const box=Utils.q('#searchResults');term=String(term||'').trim();if(!box)return;
    if(term.length<2){box.classList.add('hidden');box.innerHTML='';return}
    const q=term.toLowerCase(),rows=[],limit=16;
    const push=(type,id,title,meta)=>{if(rows.length<limit)rows.push({type,id,title:title||id,meta:meta||''})};

    (Store.briefs||[]).some(b=>{if([b.id,b.judul,b.konten_pilar,b.kategori_konten].join(' ').toLowerCase().includes(q))push('brief',b.id,b.judul||b.id,[b.konten_pilar,b.status].filter(Boolean).join(' • '));return rows.length>=limit});
    if(rows.length<limit)(Store.tasks||[]).some(t=>{if([t.id,t.judul_tugas,t.petugas,t.jobdesk,t.status].join(' ').toLowerCase().includes(q))push('task',t.id,t.judul_tugas||t.id,[t.petugas,t.status].filter(Boolean).join(' • '));return rows.length>=limit});
    if(rows.length<limit)(Store.meetings||[]).some(r=>{if([r.id,r.judul_rapat,r.peserta,r.notulen_preview,r.notulen,r.agenda,r.keputusan_preview,r.keputusan,r.follow_up].join(' ').toLowerCase().includes(q))push('meeting',r.id,r.judul_rapat||r.id,['Rapat',Utils.formatDate(r.tanggal)].filter(Boolean).join(' • '));return rows.length>=limit});
    if(rows.length<limit)(Store.hotIssues||[]).some(h=>{if([h.id,h.judul,h.ringkasan,h.kategori,h.sumber,h.opd_primary].join(' ').toLowerCase().includes(q))push('hot',h.id,h.judul||h.id,['Hot Issue',h.status].filter(Boolean).join(' • '));return rows.length>=limit});
    if(rows.length<limit)(Store.footages||[]).some(f=>{if([f.id,f.judul,f.keterangan,f.created_by,f.link_gdrive].join(' ').toLowerCase().includes(q))push('footage',f.id,f.judul||f.id,['Footage',f.created_by].filter(Boolean).join(' • '));return rows.length>=limit});

    box.innerHTML=rows.map(x=>`<div class="search-result" data-search-type="${Utils.esc(x.type)}" data-search-id="${Utils.esc(x.id)}"><strong>${Utils.esc(x.title||x.id)}</strong><span>${Utils.esc(x.meta||'')}</span></div>`).join('')||'<div class="empty" style="padding:20px">Tidak ditemukan pada cache lokal</div>';
    box.classList.remove('hidden');
    Utils.qa('[data-search-id]',box).forEach(r=>r.onclick=async()=>{
      box.classList.add('hidden');const type=r.dataset.searchType,id=r.dataset.searchId;
      if(type==='brief')BriefModule.view(id);
      else if(type==='task')TaskModule.view(id);
      else if(type==='meeting')Meeting.view(id);
      else if(type==='hot')await HotIssue.view(id);
      else if(type==='footage'){const f=FootageModule.get(id);if(f&&Auth.has('footage.edit'))FootageModule.openForm(f);else navigate('footages')}
    })
  }
  function updateNotif(){}
  function startNotificationPolling(){}
  function stopNotificationPolling(){}

  function profile(){const u=Auth.session.user;Utils.modal('Profil Pengguna',`<div class="profile-hero"><div class="avatar">${Utils.initials(u.nama)}</div><div><h2 style="margin:0">${Utils.esc(u.nama)}</h2><p class="cell-sub">${Utils.esc(u.username)} • ${Utils.esc(u.role)}</p></div></div><div class="login-note" style="margin-top:20px">Hak akses menggunakan Role Preset + Permission modular per akun.</div>`,`<button class="btn" data-close-modal>Tutup</button><button class="btn btn-danger" data-action="logout">Keluar</button>`,'small')}
  function contextAdd(){if(current==='briefs'&&Auth.has('brief.create'))BriefModule.openForm();else if(current==='tasks'&&Auth.has('task.create'))TaskModule.openForm();else if(current==='hotissues'&&Auth.has('hotissue.create'))HotIssue.openForm();else if(current==='meetings'&&Auth.has('meeting.create'))Meeting.openForm();else if(current==='htmlfiles'&&Auth.has('html.manage'))HtmlDocumentModule.openForm();else if(current==='footages'&&Auth.has('footage.create'))FootageModule.openForm();else Utils.toast('Tidak ada aksi tambah pada halaman ini')}
  async function publicCalendar(){window.__MWG_BOOT__?.ready?.();document.body.classList.add('public-mode');Utils.q('#app').innerHTML=`<main class="public-calendar-page"><header class="topbar public-topbar"><div class="public-brand"><div class="brand-mark"><img src="${APP_LOGO_DATA}" alt="Logo MEDIA WG"></div><div><strong>${Utils.esc(Config.data.appName)}</strong><span>${Utils.esc(Config.data.organization)}</span></div></div><div class="page-heading"><h2>Kalender</h2><p>Jadwal brief dan tugas</p></div><div class="top-actions"><button class="icon-btn" type="button" data-action="theme-cycle" title="Ganti tema"><span data-theme-icon>${Theme.icon()}</span></button><button class="btn btn-soft browser-only" type="button" data-pwa-install>📲 Instal App</button><span class="badge badge-blue">Publik • v${APP_VERSION}</span><a class="btn btn-primary" href="${location.href.split('#')[0]}">Login CMS</a></div></header><section class="content"><div id="publicCalendarWrap"><div class="card card-pad"><div class="skeleton" style="height:400px"></div></div></div></section></main>`;const publicTheme=Utils.q('[data-action="theme-cycle"]');if(publicTheme)publicTheme.onclick=Theme.cycle;try{const data=await API.call('publicCalendar');Store.briefs=data;Store.tasks=[];Utils.q('#publicCalendarWrap').innerHTML=CalendarModule.page(true);CalendarModule.bind()}catch(e){Utils.q('#publicCalendarWrap').innerHTML=`<div class="card empty"><div class="empty-icon">⚠️</div><strong>Kalender publik gagal dimuat</strong><p>${Utils.esc(e.message)}</p></div>`}}
  window.addEventListener('hashchange',()=>{if(location.hash==='#public')publicCalendar();else if(Auth.session){if(!Utils.q('.app-shell'))renderShell();const r=location.hash.slice(1);reload(routes[r]?r:'dashboard')}else renderLogin()});
  return {init,renderLogin,reload,navigate};
})();

document.addEventListener('DOMContentLoaded',()=>{
  // v1.20.1: boot tidak boleh menunggu config.json. URL fallback sudah tertanam di HTML.
  // Config pusat dimuat paralel dan dibatasi timeout agar halaman tidak pernah putih kosong.
  try{PWA.init()}catch(e){console.warn('PWA init:',e)}
  try{OfflineQueue.init()}catch(e){console.warn('OfflineQueue init:',e)}
  try{API.initFastSync?.();API.initSimpleCrudSync?.()}catch(e){console.warn('API init:',e)}
  Promise.resolve(App.init()).catch(err=>{
    console.error('Boot CMS gagal:',err);
    try{window.__MWG_BOOT__?.fail?.(err)}catch{}
    const root=document.getElementById('app');
    if(root)root.innerHTML='<div style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#f4f7fb;font-family:system-ui"><div style="max-width:520px;background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:24px"><strong style="display:block;font-size:18px;color:#4a1028;margin-bottom:8px">Aplikasi gagal memulai</strong><div style="font-size:13px;color:#64748b;line-height:1.6">Muat ulang halaman. Jika masih terjadi, buka Pengaturan setelah aplikasi pulih dan periksa koneksi.</div></div></div>';
  });
  Config.loadRemote().then(out=>{
    if(!out?.ok)console.warn('Config pusat tidak tersedia, memakai fallback:',out?.error||'');
    if(out?.ok&&location.hash==='#listening'){
      setTimeout(()=>{try{SocialListening.load(true)}catch{}},20);
    }
  }).catch(()=>{});
});
