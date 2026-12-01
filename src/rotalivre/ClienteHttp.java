package rotalivre;
import java.net.*;
import java.net.http.*;
import java.time.Duration;
import java.util.Map;
import java.io.IOException;
public class ClienteHttp {
    private final HttpClient cliente=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(4)).build();
    public Map<String,Object> getJson(String url) {
        // TODO 1: criar GET com timeout de 5 segundos, enviar, verificar status e interpretar JSON.
        // Converta timeout em ApiException(504,...), outros erros externos em ApiException(502,...).
        throw new ApiException(501,"Cliente HTTP ainda não implementado.");
    }
}
