# Hesabe checkout payment icon

Shopify checkout does **not** load logos from this extension folder. Icons come from Shopify’s shared library: [activemerchant/payment_icons](https://github.com/activemerchant/payment_icons).

`assets/hesabe.svg` is a 38×24 icon that follows their [contribution guidelines](https://github.com/activemerchant/payment_icons/blob/master/CONTRIBUTING.md). Source mark: https://merchant.hesabe.com/hesabe.jpeg

## 1. Open a payment_icons PR

1. Fork and clone https://github.com/activemerchant/payment_icons
2. Copy `assets/hesabe.svg` to `app/assets/images/payment_icons/hesabe.svg`
3. Add this entry to `db/payment_icons.yml` (alphabetically near similar names, or at the end if the repo prefers that):

```yaml
- name: hesabe
  label: Hesabe
  group: other
```

4. Open a PR stating you are a Payments Partner adding a checkout icon for the Hesabe payments app.
5. Only Shopify Partners–approved icons are merged. After merge, wait until Shopify production picks up the new `payment_icons` gem version. Deploying `"hesabe"` before that fails with `supported_payment_methods ... not permitted`.

## 2. After Shopify ships the icon

Update `shopify.extension.toml`:

```toml
supported_payment_methods = [ "hesabe", "knet", "master", "visa", "american_express", "samsung_pay", "deema" ]
buyer_label = "Credit & Debit Cards"
```

Then run `shopify app deploy`.

Do **not** add `"hesabe"` to `supported_payment_methods` until the icon is live in Shopify production.
